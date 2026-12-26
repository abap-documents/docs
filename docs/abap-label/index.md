---
title: abap-label
---

# Overview

abap-label builds a label in plain ABAP, in millimeters, and returns it as the program a label printer prints and as an SVG preview.

A label printer does not print a PDF. It takes a short program in its own printer language: where each field goes, in which font, which barcode with which module width. The printer draws the picture itself, with the fonts and barcode encoders it carries. Shipping labels, pallet labels, bin labels and product labels are printed this way.

abap-label writes **ZPL II**, the language of Zebra label printers. Both names are trademarks of their owner; the library and this site are not affiliated with it. One method is an exception: `mobile_text( )` writes a label of plain upright text at 8 dots per millimeter as a CPCL program, the language of mobile printers. You give positions and sizes in millimeters, and the library converts them into the dots of the printer.

## The shortest label

<!-- picture: img/shortest.svg from lv_svg -->
```abap
DATA(lo_label) = zabapdoc_cl_adoc_label=>create( width      = 60
                                                  height     = 30
                                                  resolution = 8 ).
lo_label->text( x = 4 y = 4 height = 5 text = `ACME GmbH` ).
lo_label->barcode( type   = zabapdoc_cl_adoc_label=>cs_barcode-code128
                   x      = 4
                   y      = 13
                   height = 12
                   data   = `ACME-4711` ).

" the program for the printer
DATA(lv_zpl) = lo_label->render( ).
" the same label as SVG
DATA(lv_svg) = lo_label->preview( ).
```

`render( )` returns the program as a string, one line per frame command or field. The 60 millimeters are 480 dots at 8 dots per millimeter (`^PW480`), and every field starts at its top left corner in dots (`^FO32,32` is 4 mm from the left and from the top):

```text
^XA
^CI28
^PW480
^LL240
^LH0,0
^FO32,32^A0N,40,40^FDACME GmbH^FS
^FO32,104^BY2^BCN,96,N,N,N,N^FD>:ACME->54711^FS
^XZ
```

The barcode data carries the code sets the library chose: `>:` starts in code set B, `>5` changes to code set C for the four digits.

`preview( )` returns the same label as SVG, drawn from the same dots:

![A label of 60 by 30 millimeters with the text ACME GmbH at the top and a Code 128 barcode below it](./img/shortest.svg)

## What the library does

| You call | You get |
| --- | --- |
| `create( )` | A label of a width and height in millimeters, for a printer of 8, 12 or 24 dots per millimeter |
| `text( )`, `box( )`, `line( )`, `ellipse( )` | Text, frames, filled boxes, lines, ellipses and circles, in black or white, and text printed in reverse - see [Building a label](./building) |
| `copies( )` | The number of labels the printer prints of this one - see [Copies](./building#copies) |
| `text( )` with `font`, `text_block( )` | The bitmap fonts of the printer, and a text wrapped into a block of lines - see [Fonts and text blocks](./fonts) |
| `barcode( )` | Code 128, GS1-128, EAN-13, QR and Data Matrix, encoded by the printer, a linear code with its text below or above it - see [Barcodes](./barcodes) |
| `image( )` | A monochrome bitmap, also read from a BMP file - see [Images](./images) |
| `template( )` | A label with placeholders, filled with the data of each label - see [Templates](./templates) |
| `render( )` | The program for the printer, as a string |
| `preview( )` | The label as SVG, to look at without a printer - see [The preview](./preview) |

`zabapdoc_cl_adoc_label_demo=>label( )` returns a complete sample label to try the classes with: a shipping label of 100 by 150 millimeters with every kind of element.

Sending the program to the printer is up to you - see [What is not supported](./not-supported).

The class is [`zabapdoc_cl_adoc_label`](/reference/abap-label/zabapdoc_cl_adoc_label). Install the library with abapGit as described in [Installation](/get-started/); its `main` is written for Standard ABAP from 7.50 and ABAP Cloud, and the branch `702` is generated from it ([Releases](/get-started/releases)).

## What is checked

The unit tests of the library compare the exact output: the program for the printer and the SVG. They run under the abaplint transpiler, not on an SAP system and not on a printer ([Testing](/get-started/testing)). A green run proves that the output is what the tests expect - not that a printer prints the label exactly as the preview shows it.

## Shipping label by print head

```abap
DATA(lo_shipping) = zabapdoc_cl_adoc_label_demo=>shipping(
    resolution = 12 recipient = `Example AG`
    address = `Sample Road 2, 20095 Hamburg` sscc = `34012345000000002` ).
DATA(lv_program) = lo_shipping->render( ).
```

Choose 8, 12 or 24 dots per millimeter for the 203, 300 or 600 dpi examples. Compare the output with the [ZPL and SVG files](https://github.com/abap-documents/templates/tree/main/shipping). The example uses a 100 × 150 mm label. Check the physical barcode size on the intended printer.
