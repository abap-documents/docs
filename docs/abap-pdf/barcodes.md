# Barcodes

After this page you can print Code 128, GS1-128, EAN-13, QR and Data Matrix symbols in a form, give a table a column of barcodes, and leave the quiet zone a scanner needs.

A barcode is an element of the type `BARCODE`: its `text` is what the symbol encodes, its `symbology` which symbol it is. The bars are worked out in plain ABAP and drawn as filled rectangles - no font, no image, nothing a printer has to know.

```abap
DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-t_element = VALUE #( ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode
                               text = `4711-0815`
                               size = 8 ) ).
DATA(lv_pdf) = zabaputil_cl_util_pdf_form=>render( ls_form ).
```

Without a `symbology` the barcode is a Code 128, at the left margin where the flow is, 0.33 mm a module and 15 mm high. `size` is the font size of the text below the bars; without it there is none.

## The symbologies

<!-- picture: img/barcodes.png from lv_pdf crop dpi 90 -->
```abap
DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-absolute = abap_true.
ls_form-t_element = VALUE #(
  ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode
    x = 20 y = 20 h = 15 size = 8 text = `4711-0815` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode
    x = 80 y = 20 h = 15 size = 8 text = `(00)34012345000000001` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode symbology = `EAN13`
    x = 20 y = 45 w = 31 h = 22 size = 8 text = `200123456789` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode symbology = `QR`
    x = 80 y = 45 w = 22 text = `https://example.com/track/4711` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-barcode symbology = `DATAMATRIX`
    x = 120 y = 45 w = 14 text = `LOT-4711` ) ).
DATA(lv_pdf) = zabaputil_cl_util_pdf_form=>render( ls_form ).
```

![A Code 128 and a GS1-128 symbol with their text below, an EAN-13 with its thirteen digits, a QR code and a Data Matrix](./img/barcodes.png)

| `symbology` | Encodes | Size |
| --- | --- | --- |
| empty or `CODE128` | Printable ASCII (32 to 126); runs of digits in code set C, at half the width. A text in the GS1 notation is GS1-128 | `w` the width (0.33 mm a module without it), `h` the height with the text below |
| `EAN13` | 12 digits - the check digit is added - or 13 with a correct one | as Code 128 |
| `QR` | Any text, as UTF-8 bytes (byte mode), error correction M, the smallest version it fits into | `w` the side of the square |
| `DATAMATRIX` | ECC 200, square, ASCII encodation: characters up to U+00FF | `w` the side of the square |

The text below the bars is printed for a linear code only. An EAN-13 given as 12 digits reads with the check digit the bars carry (`2001234567893` above). A QR code and a Data Matrix have no text below them.

`symbology` is the same in upper or lower case. The constant structure `cs_type` of [`zabaputil_cl_util_pdf_barcode`](/reference/abap-pdf/zabaputil_cl_util_pdf_barcode) has the four names: its component `qr` is `QR`.

## GS1-128

A text in the GS1 notation - application identifiers in parentheses, `(00)340123450000000017` or `(02)04012345000009(37)24(10)LOT42` - is written as GS1-128: the start character is followed by FNC1, the parentheses are left out, and a value of a variable length that is not the last one ends with FNC1. You do not choose GS1-128; the opening parenthesis does.

A GS1 key with a check digit - SSCC, GTIN, GLN, GSRN - may be given one digit short. `(00)34012345000000001` is encoded with its check digit `7`, and the text below the bars says `(00)340123450000000017`. A key of its full length is encoded as it is: a wrong check digit is not refused when the form is printed.

## Quiet zones

A scanner needs light space around a symbol, the quiet zone. [`zabaputil_cl_util_pdf_barcode`](/reference/abap-pdf/zabaputil_cl_util_pdf_barcode) names these:

| Symbol | Quiet zone |
| --- | --- |
| Code 128, GS1-128 | 10 modules left and right |
| QR | 4 modules on every side |
| Data Matrix | 1 module on every side |

**A barcode element draws the modules only.** Its quiet zone is yours to leave free: keep other elements, frames and the edge of a label that far away. With the default module of 0.33 mm, ten modules are 3.3 mm.

**In a table the quiet zone is inside the cell.** A cell has lines around it, so the symbol is made smaller until its quiet zone fits between them: 10 modules on each side for Code 128, 11 for EAN-13, 4 for QR, 1 for Data Matrix.

## A column of barcodes

A column of a table becomes a barcode with its `symbology`: every data row draws the value of that column as a symbol instead of a text. `height` is the height of the bars of a linear code (10 mm without it), or the side of a matrix code (the width of the column without it).

<!-- picture: img/barcode-column.png from lv_pdf crop dpi 90 -->
```abap
TYPES: BEGIN OF ty_s_parcel,
         number TYPE string,
         sscc   TYPE string,
         track  TYPE string,
       END OF ty_s_parcel.
TYPES: BEGIN OF ty_s_shipment,
         t_parcel TYPE STANDARD TABLE OF ty_s_parcel WITH EMPTY KEY,
       END OF ty_s_shipment.

DATA(ls_data) = VALUE ty_s_shipment(
  t_parcel = VALUE #( ( number = `1` sscc = `(00)34012345000000001` track = `https://example.com/track/1` )
                      ( number = `2` sscc = `(00)34012345000000002` track = `https://example.com/track/2` ) ) ).

DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-t_element = VALUE #(
  ( type = zabaputil_cl_util_pdf_form=>cs_type-table source = `T_PARCEL`
    t_column = VALUE #( ( name = `NUMBER` title = `Parcel` width = 20 )
                        ( name = `SSCC` title = `SSCC` symbology = `CODE128` height = 12 )
                        ( name = `TRACK` title = `Tracking` width = 30 symbology = `QR` ) ) ) ).
DATA(lv_pdf) = zabaputil_cl_util_pdf_form=>render( val  = ls_form
                                               data = ls_data ).
```

![A table of two parcels: their number, a GS1-128 symbol of the SSCC and a QR code in every row](./img/barcode-column.png)

- The header row and the sums stay texts; an empty cell stays empty.
- A row is as high as its symbol needs, and such a row is never cut at a page break.
- The value of a GS1-128 column is encoded with its check digit, as above; no text is printed below the bars of a cell.
- Printed without data, the rows show the placeholders as texts - a barcode is drawn only of a value.

## Drawing a barcode yourself

Without a form, [`zabaputil_cl_util_pdf_barcode`](/reference/abap-pdf/zabaputil_cl_util_pdf_barcode) has the symbols as methods:

| Method | Returns |
| --- | --- |
| `code128( val )` | The modules of a Code 128 or GS1-128 symbol: `1` a bar module, `0` a space module |
| `ean13( val )` | The 95 modules of an EAN-13 symbol |
| `qr( val ecc mask )` | The rows of a QR code; `ecc` is `L`, `M` (the default), `Q` or `H` |
| `datamatrix( val )` | The rows of a Data Matrix |
| `modules( type val )` | The rows of any of them - one row for a linear code |
| `gs1_text( val )` | GS1 data as it is printed below its bars, with the check digits added |
| `draw( page modules x y w h )` | The bars of linear modules on a page, in its fill color |
| `draw_symbol( page type val x y w h )` | Any symbol on a page, in black, inside the box; a matrix code with square modules at its top left corner |

```abap
DATA(lo_pdf) = zabaputil_cl_util_pdf=>create( unit = `mm` ).
DATA(lo_page) = lo_pdf->add_page( ).
zabaputil_cl_util_pdf_barcode=>draw_symbol( page = lo_page
                                         type = zabaputil_cl_util_pdf_barcode=>cs_type-qr
                                         val  = `https://example.com/track/4711`
                                         x    = 20
                                         y    = 20
                                         w    = 30
                                         h    = 30 ).
DATA(lv_pdf) = lo_pdf->render( ).
```

[Without a form](./without-form) has more on the page and its coordinates.

## How it is checked

The unit tests hold the expected modules of each symbology. Those modules were checked outside the tests: read back from the rendered PDF with zxing-cpp, the QR and Data Matrix symbols with no corrected codeword. The PDF/A file the library's workflow gives to veraPDF has a GS1-128 barcode and a table with a Code 128 and a QR column. See [Testing](/get-started/testing) for what a green run proves.

## What is not supported

- QR in byte mode only - no numeric, alphanumeric or Kanji mode, no structured append.
- Data Matrix in square sizes and ASCII encodation only - no rectangular symbols, no C40, Text or Base 256 encodation; characters above U+00FF are refused.
- No other symbologies: no Code 39, no Interleaved 2 of 5, no PDF417, no UPC-A.
