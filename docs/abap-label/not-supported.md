# What is not supported

After this page you know what abap-label leaves to you - above all, sending the label to the printer - and what it does not do.

## Sending the label to the printer

abap-label builds the program; it does not print it. `render( )` returns a string, and getting it to the printer is up to you - through the spool, a socket, a print service or a cloud print service. The library calls none of them.

- The program declares UTF-8 as its character set (`^CI28`), so the bytes you send must be UTF-8.
- One call of `render( )` returns one label, from `^XA` to `^XZ`.

## Not part of the library

The library leaves these out on purpose:

- **Sending the label to the printer**, as above.
- **Converting a color image** into a black-and-white bitmap.
- **Printer settings** that are not part of a label: calibration, network, media type.
- **The fonts of the printer as files**: the preview uses fonts of the browser - see [The preview](./preview).

## Not in the library at this version

What a label can hold today is text in the scalable font, boxes, lines and five barcodes - see [Building a label](./building) and [Barcodes](./barcodes). The library does not have:

- **Other printer languages**: it writes ZPL II only.
- **Images**: no bitmap or logo on a label.
- **Other fonts** than the scalable font `0`, and **text blocks** that wrap a text over several lines.
- **White on black**: reverse printing, white boxes and lines.
- **Ellipses and circles.**
- **Copies**: the number of copies of a label.
- **The interpretation line** of a barcode printed by the printer: put the text below the bars yourself, with `zabaputil_cl_util_label=>gs1_text( )` for GS1 data.
- **Templates**: a label with placeholders, filled with data.
- **Several labels in one output** from a table of data.
- **Reading a program back** into a label, to preview a program written elsewhere.

What is printed is checked only as far as the unit tests go: they compare the program and the SVG exactly, under the abaplint transpiler, not on a printer ([Testing](/get-started/testing)).
