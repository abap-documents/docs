# What is not supported

After this page you know what abap-label leaves to you - above all, sending the label to the printer - and what it does not do.

## Sending the label to the printer

abap-label builds the program; it does not print it. `render( )` returns a string, and getting it to the printer is up to you - through the spool, a socket, a print service or a cloud print service. The library calls none of them.

- The program declares UTF-8 as its character set (`^CI28`), so the bytes you send must be UTF-8.
- One call of `render( )` returns one label, from `^XA` to `^XZ` - printed as many times as [`copies( )`](./building#copies) asks.

## Not part of the library

The library leaves these out on purpose:

- **Sending the label to the printer**, as above.
- **Converting a color image** into a black-and-white bitmap, and image formats other than a BMP of 1 bit per pixel - see [Images](./images).
- **Scaling an image**: one character of its rows is one dot of the printer.
- **Printer settings** that are not part of a label: calibration, network, media type, darkness, speed.
- **The fonts of the printer as files**, fonts downloaded to the printer, and code pages other than UTF-8. The preview uses fonts of the browser - see [The preview](./preview).
- **Further barcodes** that the printer knows - Code 39, PDF417 and the others; the five of [Barcodes](./barcodes) are those the library has.
- **A hanging indent** in a text block.
- **Serial numbers** counted up by the printer, and **formats stored in the printer**.

## What the elements do not take

- **A QR code** is printed upright only; another orientation raises.
- **The interpretation line** is printed with a linear code only - Code 128, GS1-128, EAN-13 -, in the scalable font at a fixed height; a QR code or a Data Matrix with one raises.
- **An image** has no orientation and no placeholders in a [template](./templates).

## Not in the library at this version

These are planned for abap-label and not built at the version this site describes:

- **Several labels in one output** from a table of data, for one print job. Fill a [template](./templates) once per label instead.
- **Reading a program back** into a label, to preview a program written elsewhere.
- **Other printer languages**: the library writes ZPL II, and with `mobile_text( )` a label of plain text in CPCL; `mobile_text( )` raises for any other element.

What is printed is checked only as far as the unit tests go: they compare the program and the SVG exactly, under the abaplint transpiler, not on a printer ([Testing](/get-started/testing)).
