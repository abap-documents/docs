# Building a label

After this page you can give a label its size and resolution, and place text, boxes and lines on it in millimeters.

<!-- picture: img/building.svg from lv_svg -->
```abap
DATA(lo_label) = zabaputil_cl_util_label=>create( width      = 80
                                                  height     = 50
                                                  resolution = 8 ).

" a frame around the label, and a filled box: its thickness is half
" of its shorter side
lo_label->box( x = 1 y = 1 width = 78 height = 48 thickness = '0.5' ).
lo_label->box( x = 62 y = 4 width = 14 height = 6 thickness = 3 ).
lo_label->text( x = 4 y = 4 height = 6 text = `Example AG` ).

lo_label->text( x = 4 y = 14 height = 4 text = `Musterstraße 1` ).
lo_label->text( x = 4 y = 20 height = 4 width = 3 text = `12345 Example City` ).

" a horizontal, a vertical and a diagonal line
lo_label->line( x1 = 1 y1 = 27 x2 = 79 y2 = 27 thickness = '0.3' ).
lo_label->line( x1 = 50 y1 = 27 x2 = 50 y2 = 49 thickness = '0.3' ).
lo_label->line( x1 = 54 y1 = 46 x2 = 75 y2 = 30 thickness = '0.5' ).

" a rounded frame and a text rotated by 90 degrees
lo_label->box( x = 4 y = 31 width = 42 height = 14 thickness = '0.4' rounding = 4 ).
lo_label->text( x = 7 y = 35 height = 6 text = `BIN 04-12` ).
lo_label->text( x           = 72
                y           = 12
                height      = 3
                text        = `FRAGILE`
                orientation = zabaputil_cl_util_label=>cs_orientation-rotated ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 50 millimeters: a thin frame, the heading Example AG with a black box beside it, two address lines - the second narrower -, the word FRAGILE turned by 90 degrees at the right edge, a horizontal and a vertical line, a rounded frame around BIN 04-12 and a diagonal line](./img/building.svg)

Every method that adds an element returns the label, so the calls can also be chained: `lo_label->box( ... )->text( ... )`. The elements are written into the program and the preview in the order they are added.

## Size and resolution

`create( )` takes the width and height of the label in millimeters and the resolution of the printer in dots per millimeter; the constants are those of `zabaputil_cl_util_label`:

| `resolution` | Constant | Printers sold as |
| --- | --- | --- |
| 8 | `cs_resolution-dpmm8` | 203 dpi |
| 12 | `cs_resolution-dpmm12` | 300 dpi |
| 24 | `cs_resolution-dpmm24` | 600 dpi |

Any other resolution, and a width or height that is not positive, raises `zabaputil_cx_util_label_error`. The width becomes the print width of the program, the height its label length - both in dots.

## Millimeters and dots

Every position and length is given in millimeters, with up to two decimals (the type `zabaputil_cl_util_label=>ty_mm`). Write a decimal as a text literal, `'0.5'`; ABAP has no decimal literal.

The library converts a length into dots with `zabaputil_cl_util_label=>dots( )`: millimeters times the resolution, rounded half away from zero. A module of 0.25 mm is 2 dots at 8 dots per millimeter, 3 at 12 and 6 at 24. So the same label written for another resolution gets other numbers in its program, and a length that falls between two dots is rounded - leave a little room.

```abap
DATA(lv_dots) = zabaputil_cl_util_label=>dots( mm         = '0.25'
                                               resolution = 12 ).
" lv_dots is 3
```

## Text

`text( )` writes one line of text in the scalable font `0` of the printer.

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner of the field, in millimeters |
| `height` | The height of the characters, in millimeters |
| `text` | The text |
| `width` | The width of the characters, in millimeters; without it, the height |
| `orientation` | One of the constants `cs_orientation`: `normal` (the default), `rotated` (90 degrees clockwise), `inverted` (180 degrees), `bottom_up` (read from the bottom up) |

- The printer draws the scalable font from 10 dots on: a height or width below 10 dots raises - at 8 dots per millimeter that is 1.25 mm.
- A turned field lies right of and below its origin, whichever way it is turned, as on the printer.
- The text is written in UTF-8, so umlauts and other characters beyond ASCII go to the printer as they are. The characters the printer language reserves - `^`, `~` and `\` - are written as hexadecimal values; you pass them as they are.
- The text is not wrapped: one call is one line.

## Boxes

`box( )` draws a frame, or a filled box.

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner, in millimeters |
| `width`, `height` | The size, in millimeters |
| `thickness` | The thickness of the frame, in millimeters; without it, one dot |
| `rounding` | The rounding of the corners, from 0 (none, the default) to 8 (as round as the shorter side allows) |

- The frame lies inside the box.
- When the thickness reaches half of the shorter side, the box is filled - there is no other parameter for it. The black box of the example is 6 mm high with a thickness of 3 mm.
- The radius of a corner is the rounding divided by 8, times half of the shorter side.
- A width or height that is not positive, a negative thickness and a rounding outside of 0 to 8 raise.

## Lines

`line( )` draws a line from the point `x1`, `y1` to the point `x2`, `y2`, with a `thickness` in millimeters (one dot without it).

- A **horizontal** line lies below its points, as thick as given.
- A **vertical** line lies right of its points.
- **Any other** line is drawn as a diagonal from corner to corner of the box of both points.

Whether a line is horizontal or vertical is decided in dots, after both points are converted.

## When a call raises

Every check is made when an element is added, so `render( )` and `preview( )` do not raise for a label built with these methods. The exception is `zabaputil_cx_util_label_error`, a subclass of `cx_no_check`: catch it where the data of a label comes from a user.

- A position left of or above the label (a negative `x` or `y`) raises.
- A position right of or below the label does not: the library does not check that an element fits. Look at the [preview](./preview), which shows the label only - what lies outside is cut off there.

## The program

`render( )` returns the label as a program for the printer, one command per line. For the example above:

```text
^XA
^CI28
^PW640
^LL400
^LH0,0
^FO8,8^GB624,384,4,B,0^FS
^FO496,32^GB112,48,24,B,0^FS
^FO32,32^A0N,48,48^FDExample AG^FS
^FO32,112^A0N,32,32^FDMusterstraße 1^FS
^FO32,160^A0N,32,24^FD12345 Example City^FS
^FO8,216^GB624,2,2,B,0^FS
^FO400,216^GB2,176,2,B,0^FS
^FO432,240^GD168,128,4,B,R^FS
^FO32,248^GB336,112,3,B,4^FS
^FO56,280^A0N,48,48^FDBIN 04-12^FS
^FO576,96^A0R,24,24^FDFRAGILE^FS
^XZ
```

A box becomes a graphic box (`^GB`), the diagonal line a graphic diagonal line (`^GD`), and a text a field in font `0` (`^A0`) with the height and width of its characters in dots.

## The model

`get( )` returns the label as data, `zabaputil_cl_util_label=>ty_s_label`: the width, the height, the resolution and the table of elements in the order they were added, all in millimeters. `render( )` and `preview( )` are computed from it; the full signature is in the [reference](/reference/abap-label/zabaputil_cl_util_label).
