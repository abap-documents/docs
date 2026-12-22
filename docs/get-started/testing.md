# How the libraries are tested

This page tells you what a green run of a library proves, what it does not, and which tools
check the files the libraries write. None of the checks runs on an SAP system.

## What runs on every change

The table describes the library checks. Individual workflows vary. HTML and text blocks use syntax and unit tests without separate file validators. The optional SO10 adapter needs a Standard ABAP system. See [Document apps](./apps) for browser checks.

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
| abap-einvoice | The KoSIT validator with the configuration of XRechnung (the schemas of CII D16B and UBL 2.1, the Schematron of EN 16931 and of XRechnung) and Mustang. The public test instances are also validated by the library and by the KoSIT validator, and both the number and the percentage of matching verdicts must meet the recorded baseline. A sample invoice of every profile, attached to a PDF/A-3b by abap-pdf, validated by Mustang | `einvoice_validate`, `zugferd_pdf` |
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

## SAP compatibility matrix

These cells track direct system evidence. A blank test history says nothing about whether an installation will succeed. Record the library, exact commit and SAP_BASIS support package with each result. A result for one library applies only to that library.

| Target | Branch | Import and activation | ABAP Unit | File opened | Runtime and memory |
| --- | --- | --- | --- | --- | --- |
| ABAP Cloud | main | Unverified | Unverified | Unverified | Unverified |
| S/4HANA 2023 | main | Unverified | Unverified | Unverified | Unverified |
| S/4HANA 2020 | main | Unverified | Unverified | Unverified | Unverified |
| Standard 7.50 | main | Unverified | Unverified | Unverified | Unverified |
| Standard 7.02 | 702 | Unverified | Unverified | Unverified | Unverified |

### Run an installation test

1. Install one library in an empty test package. Record the revision and any activation messages before making changes.
2. Run ABAP Unit for the package. Record tests run, skipped and failed.
3. Run the matching method body below in a local test class. The examples use 7.50 syntax. On 7.02 use the installed test classes from the generated branch.
4. Save the returned file through the application's normal download path. Check a representative file in an independent viewer and record the viewer version.
5. Repeat with a second session and a background run where available. Record elapsed time, memory, output size and any differences. Use the same input for each comparison.

#### PDF

```abap
DATA(lo_note) = NEW zabapdoc_cl_adoc_pdf_demo( ).
lo_note->vbeln = `80004711`.
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_note ).
ASSERT xstrlen( lv_pdf ) > 0.
```

#### Word

```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx_demo=>document( ).
ASSERT xstrlen( lv_docx ) > 0.
```

Check page breaks, the last item and the footer in Word for Windows, Word for Mac and LibreOffice. Record a separate result for each version, including any document repair prompt.

#### E-invoice

```abap
DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write(
    invoice = zabapdoc_cl_adoc_einv_demo=>invoice( )
    profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).
ASSERT xstrlen( lv_xml ) > 0.
```

#### Label

```abap
DATA(lo_label) = zabapdoc_cl_adoc_label_demo=>label( ).
DATA(lv_zpl) = lo_label->render( ).
ASSERT lv_zpl CS `^XA` AND lv_zpl CS `^XZ`.
```

#### Chart

```abap
DATA(lv_svg) = zabapdoc_cl_adoc_chart_demo=>chart( zabapdoc_cl_adoc_chart=>type-donut ).
ASSERT lv_svg CS `<svg`.
```

#### HTML

```abap
DATA(lv_body) = zabapdoc_cl_adoc_html=>report( `A & B` ).
ASSERT lv_body CS `A &amp; B`.
```

#### Text blocks

```abap
DATA(lo_message) = zabapdoc_cl_adoc_textblocks=>create( ).
lo_message->add( `Hello &NAME&` )->set( name = `NAME` value = `A & B` ).
ASSERT lo_message->to_html( ) CS `A &amp; B`.
```

#### Document tools

Use [Document apps](./apps) for dependencies and sample workflows. Check activation and launch on your target platform separately. For production labels record the printer, firmware, resolution and the barcode readings alongside a physical sample.
