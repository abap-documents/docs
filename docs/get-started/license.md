# License

Every library is under the MIT License: you may use, copy, change and pass on its classes, in
your own products too, as long as the copyright notice and the license text go with them.

## The license of a library

The file `LICENSE` in each repository is the MIT License. It also says that the software comes
"as is", without warranty of any kind.

## LICENSES-THIRD-PARTY.txt

Some of what is in the classes is the work of others: code a library started from or took
over from another library of the family, tables and numbers taken from a project or a
standard - the patterns and blocks of barcodes, the font metrics of the standard PDF fonts,
the character properties of Unicode, the code lists of EN 16931. A library with such parts
lists them with their notice and their license in `LICENSES-THIRD-PARTY.txt`; one without them,
such as abap-html or abap-textblocks, has no such file.

- If you copy the classes into a system or a product of your own, take that file along.
- Nothing in it is loaded at run time: the classes under `src/` are all there is.
- The tools a library is only checked with - validators, renderers, barcode readers - are no
  part of it and are not listed there.

## Documents of tax law

An invoice is a document of tax law. **No library gives an assurance that a file it writes
meets the law**, and this site does not either. A file that a validator accepts is valid for
that validator - whoever issues the invoice checks that it is right. XRechnung, ZUGFeRD and
Factur-X are names of others, used to say what format a file follows.

## This site

The text and the examples of this site are under the MIT License as well - see
[LICENSE](https://github.com/abap-documents/docs/blob/main/LICENSE).
