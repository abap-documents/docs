# How the libraries are tested

This page tells you what a green run of a library proves, what it does not, and which tools
check the files the libraries write. None of the checks runs on an SAP system.

## What runs on every change

Every pull request and every push to `main` of a library runs:

| Check | What it is |
| --- | --- |
| Lint as Standard ABAP 7.50 | [abaplint](https://abaplint.org) parses every class and runs its syntax check and rules, against the API of the system |
| Lint as ABAP Cloud | The same in the language version of ABAP Cloud |
| Downport, linted as 7.02 | The source rewritten for the branch `702`, then linted as 7.02 - see [Releases](./releases) |
| Rename | Every class still lints when its prefix is swapped, for a consumer that copies the classes under a namespace of its own |
| Unit tests, twice | The ABAP Unit tests of the library, transpiled to JavaScript by the abaplint transpiler and run in Node.js - once on `main`, once on the downported source |
| The files, by other tools | The files the tests write, given to validators and viewers - see below |

## What a green run proves

- The source parses and passes abaplint's syntax check for Standard ABAP 7.50, for ABAP Cloud
  and, downported, for 7.02.
- What the unit tests expect holds in the transpiled runtime: the numbers, the texts, the bytes
  of a file, compared with expected values.
- The files the tests write are accepted by the tools listed below - valid for those tools.

## What it does not prove

- **That a system activates the classes.** abaplint is not the ABAP compiler of an SAP system;
  a difference between the two shows only on a system.
- **That the classes behave the same on the ABAP kernel.** The tests run in JavaScript with
  [open-abap-core](https://github.com/open-abap/open-abap-core) standing in for the system
  classes. Where a library gives run times, they are measured there, not on ABAP.
- **That a document is right for its purpose.** A PDF/A file a validator accepts is valid for
  that validator; an e-invoice the reference validators accept is valid for them. Neither says
  that an invoice meets the law of a country - see [License](./license).

## The files, checked by other tools

| Library | Checked with | In a workflow |
| --- | --- | --- |
| abap-pdf | veraPDF (inside Mustang) for PDF/A-3b; Mustang for a Factur-X file as a whole - the PDF/A part, the XMP of the invoice, the XML against its schema and the rules of its profile | `pdf_validate` |
| abap-einvoice | The KoSIT validator with the configuration of XRechnung (the schemas of CII D16B and UBL 2.1, the Schematron of EN 16931 and of XRechnung) and Mustang. The public test instances are also validated by the library and by the KoSIT validator, and the number of instances with the same verdict may not fall. A sample invoice of every profile, attached to a PDF/A-3b by abap-pdf, validated by Mustang | `einvoice_validate`, `zugferd_pdf` |
| abap-docx | Every part of a document against the schemas of ECMA-376, the text read back with python-docx, and every document converted to PDF by LibreOffice | `docx_validate` |
| abap-label | The SVG of every preview parsed as XML and drawn by one renderer at a pinned version. The code for the printer is not sent to a printer | `label_preview` |
| abap-chart | The SVG of every chart parsed as XML, checked against the subset of SVG that abap-pdf reads, and drawn by one renderer with one pinned font - a text cut off or two texts on each other fail. Every chart also placed in a PDF by abap-pdf, which may leave nothing of it out | `chart_render` |

Where a workflow gives the tools files that are broken on purpose and fails unless they are
rejected (abap-einvoice, abap-docx, abap-label, abap-chart), a green run cannot come from a
check that accepts everything.

Some checks were made once, outside a workflow - the libraries say which in their `AGENTS.md`,
for example the barcodes of abap-pdf read back by a barcode reader.

## The examples of this site

Every example on this site that is a whole class or a method body is linted by abaplint
against the libraries at the commits this site describes: it parses, and every class, method,
parameter and type it names exists. The pictures of results are made by running the example
under the transpiler.
