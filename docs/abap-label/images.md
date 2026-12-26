# Images

After this page you can put a logo or any other monochrome bitmap on a label, given as rows of dots or read from a BMP file of 1 bit per pixel.

<!-- picture: img/images.svg from lv_svg -->
```abap
" a logo of 48 x 48 dots: a black disc with a white square in it
DATA lt_logo TYPE string_table.
DO 48 TIMES.
  DATA(lv_y) = 2 * sy-index - 49.
  DATA(lv_row) = ``.
  DO 48 TIMES.
    DATA(lv_x) = 2 * sy-index - 49.
    IF lv_x * lv_x + lv_y * lv_y <= 2209 AND NOT ( abs( lv_x ) < 16 AND abs( lv_y ) < 16 ).
      lv_row = lv_row && `1`.
    ELSE.
      lv_row = lv_row && `0`.
    ENDIF.
  ENDDO.
  INSERT lv_row INTO TABLE lt_logo.
ENDDO.

DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 60
                                                  height     = 14
                                                  resolution = 8 ).
lo_label->image( x = 4 y = 4 rows = lt_logo ).
lo_label->text( x = 12 y = 5 height = 5 text = `ACME GmbH` ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 60 by 14 millimeters with a small black disc with a white square in its middle, and the text ACME GmbH beside it](./img/images.svg)

## Rows of dots

`image( )` takes the bitmap as a table of strings, `string_table`: its rows from the top, one character per dot of the printer, `1` black and `0` white.

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner of the image, in millimeters |
| `rows` | The rows from the top |

- **One character is one dot.** The image is not scaled: its size on the label depends on the resolution. The logo of 48 dots is 6 mm wide at 8 dots per millimeter, 4 mm at 12 and 2 mm at 24. Make the bitmap for the resolution of the printer.
- All rows must be of the same length and hold `0` and `1` only, and there must be at least one row; anything else raises `zabapdoc_cx_adoc_label_error` when the image is added.
- An image has no orientation: it is printed as given.
- The preview draws every black dot, so it shows the image as the printer gets it.

## A BMP file

`zabapdoc_cl_adoc_label_image=>from_bmp( )` reads a BMP file into such rows. The file of this example is an arrow of 8 x 8 pixels:

```abap
DATA(lv_bmp) = CONV xstring( `424D5E000000000000003E0000002800000008000000080000000100` &&
                             `01000000000020000000130B0000130B000002000000000000000000` &&
                             `0000FFFFFF00E7000000E7000000E7000000E70000000000000081000000C3000000E7000000` ).
DATA(lt_rows) = zabapdoc_cl_adoc_label_image=>from_bmp( lv_bmp ).

DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 20
                                                  height     = 10
                                                  resolution = 8 ).
lo_label->image( x = 2 y = 2 rows = lt_rows ).
DATA(lv_zpl) = lo_label->render( ).
```

`lt_rows` holds the arrow from the top, `00011000` to `00011000`, and the program gets it as a graphic field:

```text
^FO16,16^GFA,8,8,1,183C7E!18:::^FS
```

8 bytes in all, 1 byte a row: the rows `18`, `3C`, `7E`, a row all black (`!`), `18`, and three times the row before (`:`) - see [The graphic field](#the-graphic-field).

What the method reads:

- A BMP file of 1 bit per pixel, without compression, with an information header of 40 bytes or more, its rows stored from the bottom up or from the top down.
- **Black is the darker of the two colors of the palette**, whichever of the two entries it is. The arrow above has black as its first entry and white as its second.
- Any other depth, a compressed file, a shorter information header, a file without palette or cut short raises `zabapdoc_cx_adoc_label_error`.

A color image or another format - PNG, JPEG, a BMP of more bits per pixel - is not read: convert it into a black-and-white BMP of 1 bit per pixel at the size in dots you need before.

## The graphic field

The printer gets the image as a graphic field (`^GF`) in ASCII hexadecimal: eight dots to a byte, the first dot in the highest bit, every row filled up with white to whole bytes. The hexadecimal digits are always written compressed, never longer than without:

| In the data | Means |
| --- | --- |
| `,` | White to the end of the row |
| `!` | Black to the end of the row |
| `:` | The same row as the one before |
| `G` to `Y`, `g` to `z` and a digit | That digit repeated: `G` to `Y` count 1 to 19, `g` to `z` 20 to 400 in steps of 20, added up |

The unit tests of the library compare the compressed data and write it out again as the printer reads it. The scheme is the one the programming guide describes for downloaded graphics; whether a printer takes all of it in a graphic field, whose own description names only the comma, is an open question of the library, to be checked on a printer.

`zabapdoc_cl_adoc_label_image` has the steps as methods of their own - `check( )`, `bytes_per_row( )`, `hex( )`, `compress( )` - see the [reference](/reference/abap-label/zabapdoc_cl_adoc_label_image).
