# Building a label

After this page you can give a label its size and resolution, place text, boxes, lines and ellipses on it in millimeters, print parts of it white on black, and have the printer print several copies.

<!-- picture: img/building.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 80
                                                  height     = 50
                                                  resolution = 8 ).

" a frame around the label, and a filled box: its thickness is half
" of its shorter side
lo_label->box( x = 1 y = 1 width = 78 height = 48 thickness = '0.5' ).
lo_label->box( x = 62 y = 4 width = 14 height = 6 thickness = 3 ).
lo_label->text( x = 4 y = 4 height = 6 text = `Example AG` ).

lo_label->text( x = 4 y = 14 height = 4 text = `Sample Street 1` ).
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
                orientation = zabapdoc_cl_adoc_label=>cs_orientation-rotated ).

DATA(lv_zpl) = lo_label->render( ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 50 millimeters: a thin frame, the heading Example AG with a black box beside it, two address lines - the second narrower -, the word FRAGILE turned by 90 degrees at the right edge, a horizontal and a vertical line, a rounded frame around BIN 04-12 and a diagonal line](./img/building.svg)

Every method that adds an element returns the label, so the calls can also be chained: `lo_label->box( ... )->text( ... )`. The elements are written into the program and the preview in the order they are added.

## Size and resolution

`create( )` takes the width and height of the label in millimeters and the resolution of the printer in dots per millimeter; the constants are those of `zabapdoc_cl_adoc_label`:

| `resolution` | Constant | Printers sold as |
| --- | --- | --- |
| 8 | `cs_resolution-dpmm8` | 203 dpi |
| 12 | `cs_resolution-dpmm12` | 300 dpi |
| 24 | `cs_resolution-dpmm24` | 600 dpi |

Any other resolution, and a width or height that is not positive, raises `zabapdoc_cx_adoc_label_error`. The width becomes the print width of the program, the height its label length - both in dots.

## Millimeters and dots

Every position and length is given in millimeters, with up to two decimals (the type `zabapdoc_cl_adoc_label=>ty_mm`). Write a decimal as a text literal, `'0.5'`; ABAP has no decimal literal.

The library converts a length into dots with `zabapdoc_cl_adoc_label=>dots( )`: millimeters times the resolution, rounded half away from zero. A module of 0.25 mm is 2 dots at 8 dots per millimeter, 3 at 12 and 6 at 24. So the same label written for another resolution gets other numbers in its program, and a length that falls between two dots is rounded - leave a little room.

```abap
DATA(lv_dots) = zabapdoc_cl_adoc_label=>dots( mm         = '0.25'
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
| `font` | One of the constants `cs_font`: the scalable font `0` (the default) or a bitmap font `A` to `H` - see [Fonts and text blocks](./fonts) |
| `reverse` | `abap_true` prints the text in reverse - see [White on black](#white-on-black) |

- The printer draws the scalable font from 10 dots on: a height or width below 10 dots raises - at 8 dots per millimeter that is 1.25 mm.
- A turned field lies right of and below its origin, whichever way it is turned, as on the printer.
- The text is written in UTF-8, so umlauts and other characters beyond ASCII go to the printer as they are. The characters the printer language reserves - `^`, `~` and `\` - are written as hexadecimal values; you pass them as they are.
- The text is not wrapped: one call is one line. `text_block( )` wraps a text into lines of a width - see [Fonts and text blocks](./fonts#text-blocks).

## Boxes

`box( )` draws a frame, or a filled box.

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner, in millimeters |
| `width`, `height` | The size, in millimeters |
| `thickness` | The thickness of the frame, in millimeters; without it, one dot |
| `rounding` | The rounding of the corners, from 0 (none, the default) to 8 (as round as the shorter side allows) |
| `color` | One of the constants `cs_color`: `black` (the default) or `white` - see [White on black](#white-on-black) |

- The frame lies inside the box.
- When the thickness reaches half of the shorter side, the box is filled - there is no other parameter for it. The black box of the example is 6 mm high with a thickness of 3 mm.
- The radius of a corner is the rounding divided by 8, times half of the shorter side.
- A width or height that is not positive, a negative thickness and a rounding outside of 0 to 8 raise.

## Lines

`line( )` draws a line from the point `x1`, `y1` to the point `x2`, `y2`, with a `thickness` in millimeters (one dot without it) and a `color`, black by default.

- A **horizontal** line lies below its points, as thick as given.
- A **vertical** line lies right of its points.
- **Any other** line is drawn as a diagonal from corner to corner of the box of both points.

Whether a line is horizontal or vertical is decided in dots, after both points are converted.

## Ellipses and circles

`ellipse( )` draws an ellipse in the box of a width and a height, and a circle when both are the same.

<!-- picture: img/ellipses.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 80
                                                  height     = 30
                                                  resolution = 8 ).
" a ring, a circle, a ring of the least thickness and a filled circle
lo_label->ellipse( x = 4 y = 4 width = 30 height = 15 thickness = '0.5' ).
lo_label->ellipse( x = 38 y = 4 width = 15 height = 15 thickness = 1 ).
lo_label->ellipse( x = 57 y = 4 width = 10 height = 5 ).
lo_label->ellipse( x = 57 y = 12 width = 10 height = 10 thickness = 5 ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 30 millimeters with a thin ring that is twice as wide as high, a thicker circle, a small flat ring and a filled circle](./img/ellipses.svg)

| Parameter | Meaning |
| --- | --- |
| `x`, `y` | The top left corner of the box around the ellipse, in millimeters |
| `width`, `height` | The size of that box, in millimeters |
| `thickness` | The thickness of the ring, in millimeters; at least two dots, also without it |
| `color` | One of the constants `cs_color`, black by default |

- The ring lies inside the box, as the frame of a box does. When the thickness reaches half of the shorter side, the ellipse is filled.
- Width and height must be 3 to 4095 dots; anything else raises.
- When width and height are the same number of dots, the program gets a graphic circle (`^GC`), else a graphic ellipse (`^GE`): `^FO456,96^GC80,40,B^FS` is the filled circle of the example.

## White on black

A box, a line or an ellipse can be white, and a text or a barcode can be printed in reverse: white where it lies on black, black where it lies on white.

<!-- picture: img/white-on-black.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 80
                                                  height     = 30
                                                  resolution = 8 ).
" a black box with a text in reverse that runs off its edge
lo_label->box( x = 4 y = 4 width = 30 height = 10 thickness = 5 ).
lo_label->text( x = 6 y = 6 height = 6 text = `KEEP DRY!!` reverse = abap_true ).
" a white line through a second black box, and a barcode in reverse on it
lo_label->box( x = 4 y = 17 width = 72 height = 10 thickness = 5 ).
lo_label->line( x1 = 4 y1 = 22 x2 = 76 y2 = 22 thickness = '0.5'
                color = zabapdoc_cl_adoc_label=>cs_color-white ).
lo_label->barcode( type    = zabapdoc_cl_adoc_label=>cs_barcode-code128
                   x       = 50
                   y       = 19
                   height  = 6
                   data    = `4711`
                   reverse = abap_true ).
DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 30 millimeters: a black box with the text KEEP DRY!! in white, whose last characters run beyond the box and are black there; a second black box with a white line across it and a barcode on it, white on the black and black where it crosses the white line](./img/white-on-black.svg)

- `color` of `box( )`, `line( )` and `ellipse( )` takes `cs_color-white`: the program gets the color `W` instead of `B`, and the element is white on whatever lies below it.
- `reverse = abap_true` on `text( )`, `text_block( )` and `barcode( )` puts the field reverse command (`^FR`) behind the field origin: `^FO48,48^FR^A0N,48,48^FDKEEP DRY!!^FS`. The printer prints the field in the reverse of what lies below it, for this field only.
- The elements are drawn in the order they are added, so a reversed text or a white line comes after the black box it lies on.

## Copies

`copies( )` sets how many labels the printer prints of this one, from 1 to 99,999,999; anything else raises.

```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 60
                                                  height     = 30
                                                  resolution = 8 ).
lo_label->text( x = 4 y = 4 height = 5 text = `ACME GmbH` ).
DATA(lv_zpl) = lo_label->copies( 3 )->render( ).
```

The program gets the print quantity before its end:

```text
^XA
^CI28
^PW480
^LL240
^LH0,0
^FO32,32^A0N,40,40^FDACME GmbH^FS
^PQ3
^XZ
```

One copy is the printer's default and writes no `^PQ`. The preview always shows one label.

## When a call raises

Every check is made when an element is added, so `render( )` and `preview( )` do not raise for a label built with `create( )` and these methods. A template is the exception: its `render( )` and `preview( )` raise until it is filled - see [Templates](./templates). The exception is `zabapdoc_cx_adoc_label_error`, a subclass of `cx_no_check`: catch it where the data of a label comes from a user.

- A position left of or above the label (a negative `x` or `y`) raises, and so does a position, a size or a thickness of more than 32000 dots - the most a printer takes.
- A position right of or below the label does not: the library does not check that an element fits. Look at the [preview](./preview), which shows the label only - what lies outside is cut off there.

## The program

`render( )` returns the label as a program for the printer, one line per frame command or field. For the example above:

```text
^XA
^CI28
^PW640
^LL400
^LH0,0
^FO8,8^GB624,384,4,B,0^FS
^FO496,32^GB112,48,24,B,0^FS
^FO32,32^A0N,48,48^FDExample AG^FS
^FO32,112^A0N,32,32^FDSample Street 1^FS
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

`get( )` returns the label as data, `zabapdoc_cl_adoc_label=>ty_s_label`: the width, the height, the resolution, the table of elements in the order they were added - all in millimeters - and the number of copies. `render( )` and `preview( )` are computed from it; the full signature is in the [reference](/reference/abap-label/zabapdoc_cl_adoc_label).
