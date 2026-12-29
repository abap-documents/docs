# Barcodes

After this page you can put Code 128, GS1-128, EAN-13, QR and Data Matrix symbols on a label, with the module width and height you need and the text of a linear code printed below or above its bars.

<!-- picture: img/barcodes.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 100
                                                  height     = 70
                                                  resolution = 8 ).

" an SSCC as GS1-128, its text printed below the bars
lo_label->barcode( type     = zabapdoc_cl_adoc_label=>cs_barcode-gs1_128
                   x        = 4
                   y        = 4
                   height   = 15
                   data     = `(00)34012345000000001`
                   readable = zabapdoc_cl_adoc_label=>cs_readable-below ).

lo_label->barcode( type   = zabapdoc_cl_adoc_label=>cs_barcode-code128
                   x      = 4
                   y      = 28
                   data   = `ACME-4711` ).
lo_label->barcode( type     = zabapdoc_cl_adoc_label=>cs_barcode-ean13
                   x        = 50
                   y        = 28
                   data     = `200123456789`
                   readable = zabapdoc_cl_adoc_label=>cs_readable-below ).

lo_label->barcode( type   = zabapdoc_cl_adoc_label=>cs_barcode-qr
                   x      = 4
                   y      = 44
                   data   = `https://example.com/p/4711` ).
lo_label->barcode( type   = zabapdoc_cl_adoc_label=>cs_barcode-datamatrix
                   x      = 26
                   y      = 44
                   data   = `ACME-4711` ).

" a Code 128 turned by 90 degrees along the right edge
lo_label->barcode( type        = zabapdoc_cl_adoc_label=>cs_barcode-code128
                   x           = 82
                   y           = 4
                   height      = 8
                   data        = `BIN-0412`
                   orientation = zabapdoc_cl_adoc_label=>cs_orientation-rotated ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 100 by 70 millimeters with a GS1-128 barcode and its text (00)340123450000000017 below it, a Code 128 barcode and an EAN-13 barcode with its 13 digits below it side by side, a QR code and a smaller Data Matrix, and a Code 128 turned by 90 degrees at the right edge](./img/barcodes.svg)

The printer encodes every barcode itself, with its own barcode commands. The preview draws the same symbol from its modules, computed in ABAP, so that both take the same room - see [The preview](./preview).

## The types

`type` is one of the constants `cs_barcode` of `zabapdoc_cl_adoc_label`:

| `type` | Data | Notes |
| --- | --- | --- |
| `cs_barcode-code128` | Printable ASCII | Data that begins with `(` raises: it is GS1 data, take `gs1_128` |
| `cs_barcode-gs1_128` | GS1 data in parentheses, `(00)34012345000000001` | See [GS1 data](#gs1-data) |
| `cs_barcode-ean13` | 12 digits, or 13 with the right check digit | A wrong check digit raises; the printer gets the 12 digits and adds the check digit itself |
| `cs_barcode-qr` | Any text, encoded as UTF-8 bytes | Error correction `ecc` L, M (the default), Q or H; upright only |
| `cs_barcode-datamatrix` | Characters up to U+00FF | ECC 200, the smallest square size the data fits into |

The data is checked when the barcode is added: data the symbol cannot hold raises `zabapdoc_cx_adoc_label_error`, so `render( )` does not raise later.

For Code 128 the library chooses the code sets itself - code set C for runs of digits, B for the rest - and writes them into the program, so that the printer does not choose others and print a symbol of another width than the preview. For a QR code it gives the printer the data in byte mode with its length, for a Data Matrix the number of rows and columns, for the same reason.

## Position, module and height

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner of the symbol, in millimeters |
| `data` | The data |
| `module` | The width of the narrowest bar, or the side of a square module, in millimeters |
| `height` | The height of the bars of Code 128, GS1-128 and EAN-13, in millimeters; 10 mm by default |
| `orientation` | One of the constants `cs_orientation`, normal by default - see [Building a label](./building#text) |
| `ecc` | The error correction of a QR code |
| `readable` | One of the constants `cs_readable`: `none` (the default), `below`, `above` - see [The interpretation line](#the-interpretation-line) |
| `reverse` | `abap_true` prints the symbol in reverse - see [White on black](./building#white-on-black) |

- **The module** defaults to 0.25 mm for the linear codes and to 0.5 mm for QR and Data Matrix. It is converted into dots and must be 1 dot at least; for every type but Data Matrix it must not be more than 10 dots. At 24 dots per millimeter the default module of a QR code is lowered to 10 dots.
- **The size of a matrix code** follows from the module and the number of modules of the symbol; `height` does not apply. In the example the QR code has 25 by 25 modules of 4 dots, the Data Matrix 14 by 14.
- **The width of a linear code** follows from the module and the data; a longer text gives a wider symbol.
- **A QR code is printed upright only**: another orientation raises.
- **No quiet zone** is added: leave free space around the symbol.

## GS1 data

GS1-128 takes the data as pairs of an application identifier in parentheses and its value: `(00)34012345000000001`, or `(01)...(10)...` for several.

- A key with a check digit - an SSCC, a GTIN, a returnable asset (`8003`), a shipment (`402`) and others - given one digit short gets its check digit added.
- A value GS1 does not allow raises: a wrong check digit in an SSCC or a GTIN, a wrong length, a letter where digits belong, a date that does not exist, a character GS1 does not have, such as a blank, `#` or an accented letter.
- An application identifier the library does not know raises.
- FNC1 is written behind the start and, when another value follows, behind every value whose length a scanner does not know from its identifier - also behind some of a fixed length, such as the country of origin `(422)`.

For the SSCC of the example, the program has the start in code set C, FNC1 and the 18 digits with the check digit 7 added, then the text as a field of its own, centered below the bars:

```text
^FO32,32^BY2^BCN,120,N,N,N,N^FD>;>800340123450000000017^FS
^FO32,154^A0N,20,20^FB312,1,0,C,0^FD(00)340123450000000017^FS
```

`zabapdoc_cl_adoc_label=>gs1_text( )` returns the data as it is printed below the bars, with the check digits the barcode adds: `(00)34012345000000001` becomes `(00)340123450000000017`. Pass it to `text( )` to place the text yourself, in a font and at a place of your choice:

```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 100
                                                  height     = 30
                                                  resolution = 8 ).
lo_label->barcode( type   = zabapdoc_cl_adoc_label=>cs_barcode-gs1_128
                   x      = 4
                   y      = 4
                   height = 15
                   data   = `(00)34012345000000001` ).
lo_label->text( x      = 4
                y      = 21
                height = 3
                text   = zabapdoc_cl_adoc_label=>gs1_text( `(00)34012345000000001` ) ).
```

## The interpretation line

`readable` has the printer print the text of a linear code - Code 128, GS1-128, EAN-13 - below or above its bars:

| `readable` | The text |
| --- | --- |
| `cs_readable-none` | None; the default |
| `cs_readable-below` | Below the bars |
| `cs_readable-above` | Above the bars |

- The printer prints the text in the scalable font, at the height of the constant `zabapdoc_cl_adoc_label=>readable_height` - 2.5 mm, and 10 dots at least. The library writes that font (`^A0N,20,20` at 8 dots per millimeter) before the barcode, so that printer and preview agree on its size.
- The text of a GS1-128 is a field of its own - see the program of the SSCC under [GS1 data](#gs1-data) -, because the printer adds no parentheses around the identifiers. Above the bars it needs room: where there is none, the printer prints its own text without parentheses.
- The text takes room of its own: below the bars it adds about the height of the text to the symbol, above them the bars move down by it. Leave that room on the label.
- The preview draws the data, GS1 data in parentheses with its check digits, and the 13 digits of an EAN-13. Where exactly the printer puts the text is approximated - see [The preview](./preview).
- A QR code or a Data Matrix with `readable` other than `none` raises: the printer prints a text with a linear code only.

## What is still open

The library names questions that only a printer can answer; the unit tests do not decide them:

- A QR code gets the length of its data in bytes of UTF-8. Whether every printer counts the bytes so is to be checked on a printer.
- A Data Matrix with characters above U+007F: the preview encodes them as Latin-1, the printer gets them in UTF-8. Whether the printer encodes them the same way is open.
- A Data Matrix gets its number of rows and columns. Older firmware takes sizes up to 49 by 49 modules only; whether that limit still matters is open.
