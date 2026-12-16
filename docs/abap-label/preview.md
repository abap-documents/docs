# The preview

After this page you know what `preview( )` returns, what it shows of a label and where it differs from the printed label.

<!-- picture: img/preview.svg from lv_svg -->
```abap
DATA(lo_label) = zabaputil_cl_util_label=>create( width      = 80
                                                  height     = 40
                                                  resolution = 8 ).
lo_label->box( x = 1 y = 1 width = 78 height = 38 thickness = '0.25' ).

" one text in each of the four orientations
lo_label->text( x = 20 y = 4 height = 4 text = `normal` ).
lo_label->text( x           = 14
                y           = 4
                height      = 4
                text        = `rotated`
                orientation = zabaputil_cl_util_label=>cs_orientation-rotated ).
lo_label->text( x           = 20
                y           = 12
                height      = 4
                text        = `inverted`
                orientation = zabaputil_cl_util_label=>cs_orientation-inverted ).
lo_label->text( x           = 4
                y           = 12
                height      = 4
                text        = `bottom up`
                orientation = zabaputil_cl_util_label=>cs_orientation-bottom_up ).

" characters wider than high, and what XML reserves
lo_label->text( x = 20 y = 20 height = 4 width = 6 text = `wide` ).
lo_label->text( x = 20 y = 28 height = 3 text = `<ACME & Example AG>` ).

lo_label->barcode( type = zabaputil_cl_util_label=>cs_barcode-qr
                   x    = 62
                   y    = 22
                   data = `https://example.com/p/4711` ).

DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 40 millimeters in a thin frame: the word normal; rotated, reading from top to bottom; inverted, upside down; bottom up, reading upward along the left edge; the word wide in broad letters; the text with angle brackets and ampersand as it is; and a QR code at the bottom right](./img/preview.svg)

## What `preview( )` returns

`preview( )` returns the label as SVG in a string. It does the same as `zabaputil_cl_util_label_svg=>svg( )` with the model of the label, `lo_label->get( )`. The library does not show or store the SVG: write it into a file or a web page yourself.

The SVG begins like this for the example:

```text
<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="40mm" viewBox="0 0 640 320">
<rect width="640" height="320" fill="#fff"/>
<rect x="9" y="9" width="622" height="302" fill="none" stroke="#000" stroke-width="2"/>
```

- `width` and `height` are the size of the label in millimeters, so a browser shows it at its real size.
- The `viewBox` counts in the dots of the printer: 80 mm at 8 dots per millimeter are 640.
- A white rectangle is the background; every element is black, one SVG element per line.
- Every element is computed from the model with the same rules as the program for the printer - the same rounding to whole dots - not read back from the program.

## What it shows as the printer does

- **Boxes and lines**: the frame inside the box, filled boxes, the rounding of the corners, horizontal, vertical and diagonal lines - at the positions and thicknesses in dots the printer gets.
- **Turned fields**: a text or a barcode is turned about its top left corner and lies right of and below it, in all four orientations.
- **Barcodes**: the modules of each symbol, computed in ABAP, at the module width and height in dots. A symbol has the size the printer prints, so what the preview shows takes the room the printed symbol takes.

## What it does not show exactly

- **The font is not the printer's.** The text is drawn in a condensed, bold sans-serif font of the browser (Arial Narrow, Liberation Sans Narrow or DejaVu Sans Condensed, whichever it has), at the height of the field, its baseline at 0.8 of the height. The widths of the characters are an approximation, and so may be the baseline: leave room after a text.
- **A text that runs too long is not reported.** The preview does not measure text; a text wider than the label is cut off at the edge of the SVG, but where the printer cuts it may differ.
- **A QR code may have another pattern.** The printer may choose another mask than the preview; the size is the same.
- **No quiet zone** is drawn around a barcode, and no offset the printer may add to a QR code.
- **Text and data are shown as given**: characters that XML reserves are escaped, so `<ACME & Example AG>` shows as it is written.

The preview is for the layout, not a proof of print. The library's unit tests compare the SVG exactly, and a workflow of the library parses every SVG of its samples and draws it with one renderer; that proves the SVG is well-formed and can be drawn, not that a printer prints what it shows.
