# The preview

After this page you know what `preview( )` returns, what it shows of a label and where it differs from the printed label.

<!-- picture: img/preview.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 80
                                                  height     = 40
                                                  resolution = 8 ).
lo_label->box( x = 1 y = 1 width = 78 height = 38 thickness = '0.25' ).

" one text in each of the four orientations
lo_label->text( x = 20 y = 4 height = 4 text = `normal` ).
lo_label->text( x           = 14
                y           = 4
                height      = 4
                text        = `rotated`
                orientation = zabapdoc_cl_adoc_label=>cs_orientation-rotated ).
lo_label->text( x           = 20
                y           = 12
                height      = 4
                text        = `inverted`
                orientation = zabapdoc_cl_adoc_label=>cs_orientation-inverted ).
lo_label->text( x           = 4
                y           = 12
                height      = 4
                text        = `bottom up`
                orientation = zabapdoc_cl_adoc_label=>cs_orientation-bottom_up ).

" characters wider than high, and what XML reserves
lo_label->text( x = 20 y = 20 height = 4 width = 6 text = `wide` ).
lo_label->text( x = 20 y = 28 height = 3 text = `<ACME & Example AG>` ).

lo_label->barcode( type = zabapdoc_cl_adoc_label=>cs_barcode-qr
                   x    = 62
                   y    = 22
                   data = `https://example.com/p/4711` ).

DATA(lv_svg) = lo_label->preview( ).
```

![A label of 80 by 40 millimeters in a thin frame: the word normal; rotated, reading from top to bottom; inverted, upside down; bottom up, reading upward along the left edge; the word wide in broad letters; the text with angle brackets and ampersand as it is; and a QR code at the bottom right](./img/preview.svg)

## What `preview( )` returns

`preview( )` returns the label as SVG in a string. It does the same as `zabapdoc_cl_adoc_label_svg=>svg( )` with the model of the label, `lo_label->get( )`. The library does not show or store the SVG: write it into a file or a web page yourself. The preview of a template raises - fill it first ([Templates](./templates)).

The SVG begins like this for the example:

```text
<svg xmlns="http://www.w3.org/2000/svg" width="80mm" height="40mm" viewBox="0 0 640 320">
<rect width="640" height="320" fill="#fff"/>
<rect x="9" y="9" width="622" height="302" fill="none" stroke="#000" stroke-width="2"/>
```

- `width` and `height` are the size of the label in millimeters, so a browser shows it at its real size.
- The `viewBox` counts in the dots of the printer: 80 mm at 8 dots per millimeter are 640.
- A white rectangle is the background; every element is black, or white where its color is white, one SVG element per line.
- Every element is computed from the model with the same rules as the program for the printer - the same rounding to whole dots - not read back from the program.

## What it shows as the printer does

- **Boxes and lines**: the frame inside the box, filled boxes, the rounding of the corners, horizontal, vertical and diagonal lines - at the positions and thicknesses in dots the printer gets.
- **Turned fields**: a text or a barcode is turned about its top left corner and lies right of and below it, in all four orientations.
- **Ellipses and circles**: the ring inside its box at its thickness in dots, or filled.
- **Images**: every black dot of the bitmap, one dot of the printer each.
- **Barcodes**: the modules of each symbol, computed in ABAP, at the module width and height in dots. A symbol has the size the printer prints, so what the preview shows takes the room the printed symbol takes.
- **White on black**: a white box, line or ellipse in white; a text or a barcode printed in reverse as the difference to what lies below it (`mix-blend-mode:difference`) - white on black, black on white, as the printer prints it ([White on black](./building#white-on-black)).

## What it does not show exactly

- **The fonts are not the printer's.** A text in the scalable font is drawn in a condensed, bold sans-serif font of the browser (Arial Narrow, Liberation Sans Narrow or DejaVu Sans Condensed, whichever it has), a text in a bitmap font in a monospaced font (DejaVu Sans Mono or Liberation Mono), its characters scaled to the width of the font's matrix. Both at the height the printer gets, the baseline at 0.8 of the height. The widths of the characters are an approximation, and so may be the baseline: leave room after a text.
- **A text block may break at other words.** The preview wraps the words itself, taking a character of the scalable font as 0.55 of its width wide and one of a bitmap font as wide as its matrix; it cuts a word longer than a line, draws lines beyond `max_lines` over the last one and stretches the lines of a justified block. The printer wraps with the real widths of its font ([Text blocks](./fonts#text-blocks)).
- **The interpretation line of a barcode is placed approximately**: centered below the bars with a gap of two dots, or above them, the bars staying where they are. Whether the printer shows the parentheses of GS1 data in it is open ([Barcodes](./barcodes#the-interpretation-line)).
- **A text that runs too long is not reported.** The preview does not measure text; a text wider than the label is cut off at the edge of the SVG, but where the printer cuts it may differ.
- **A QR code may have another pattern.** The printer may choose another mask than the preview; the size is the same.
- **No quiet zone** is drawn around a barcode. A QR code is drawn 10 dots below its position, as two independent renderers of the printer language do; no printer has confirmed it.
- **Text and data are shown as given**: characters that XML reserves are escaped, so `<ACME & Example AG>` shows as it is written.
- **One label**: the number of copies is not shown.

The preview is for the layout, not a proof of print. The library's unit tests compare the SVG exactly, and a workflow of the library parses every SVG of its samples and draws it with one renderer; that proves the SVG is well-formed and can be drawn, not that a printer prints what it shows.
