# PDF/A and attachments

After this page you can write a form as PDF/A-3b for an archive - with the library's built-in font, no font file needed -, embed files into a PDF, read the files embedded into a PDF you received, and know which validator has checked which part of such a file.

## A form as PDF/A-3b

A form is PDF/A-3b when its `pdfa` is set. PDF/A embeds every font, and the standard fonts are not embedded - so a PDF/A form needs a `fallback_font`, a TrueType font, and writes **every** text in it. The library brings one: [`zabapdoc_cl_adoc_pdf_font_emb=>regular( )`](./images-fonts#the-built-in-font), DejaVu Sans for the Latin languages of Europe.

<!-- picture: img/archived-note.png from lv_pdf crop dpi 72 -->
```abap
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-title = `Delivery note 80004711`.
ls_form-pdfa = abap_true.
ls_form-fallback_font = zabapdoc_cl_adoc_pdf_font_emb=>regular( ).
ls_form-t_element = VALUE #(
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text size = 14 text = `Delivery note 80004711` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = `ACME GmbH, Sample Street 1, 12345 Sample City` )
  ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-barcode text = `(00)34012345000000001` size = 8 ) ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( ls_form ).
```

![The heading "Delivery note 80004711", the address line of ACME GmbH and a GS1-128 barcode with its text below - all text in DejaVu Sans](./img/archived-note.png)

- Every element is written in the fallback font, whatever its `font` says - a bold text is not bold. The texts of an SVG picture too.
- `fallback_font` empty raises `zabapdoc_cx_adoc_pdf_error` (`PDF/A: the form needs a fallback_font`) when the form is built.
- A character the font has no glyph for raises when the file is rendered - PDF/A does not allow the missing glyph. The built-in font has the Latin languages of Europe and the signs of an invoice - [the list](./images-fonts#the-characters-it-has). For Greek, Cyrillic or any other script the form needs a font file of your own with every character your data may have: `ls_form-fallback_font` takes its bytes the same way.

See [Images and fonts](./images-fonts) for what an embedded font is and what it does not do.

## Without a form

[`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf) has `set_pdfa( )`; every font of the document has to come from `font_ttf( )` - the built-in font in both its cuts, or a file of your own:

```abap
CLASS zcl_archived_page DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    CLASS-METHODS render
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_archived_page IMPLEMENTATION.
  METHOD render.
    DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
    lo_pdf->set_pdfa( ).
    lo_pdf->set_info( title  = `Archived page`
                      author = `ACME GmbH` ).
    DATA(lo_page) = lo_pdf->add_page( ).
    lo_page->set_font( font = lo_pdf->font_ttf( zabapdoc_cl_adoc_pdf_font_emb=>bold( ) )
                       size = 14 ).
    lo_page->text( x   = 20
                   y   = 25
                   val = `Archived page` ).
    lo_page->set_font( font = lo_pdf->font_ttf( zabapdoc_cl_adoc_pdf_font_emb=>regular( ) )
                       size = 12 ).
    lo_page->text( x   = 20
                   y   = 35
                   val = `Archived on 2027-01-15` ).
    result = lo_pdf->render( ).
  ENDMETHOD.
ENDCLASS.
```

### What `render( )` refuses

Under PDF/A `render( )` raises `zabapdoc_cx_adoc_pdf_error` instead of writing a file that cannot be PDF/A:

| When the document has | The message starts with |
| --- | --- |
| A standard font from `font( )` - even one asked for and not used | `PDF/A: the standard font ... is not embedded` |
| A character no font has a glyph for | `PDF/A: the fonts have no glyph for ...` |
| Fields of a fillable form (`field_text( )`, `field_checkbox( )`) - their appearance is written in Helvetica | `PDF/A: the fields of a form are written in Helvetica` |
| A password (`set_password( )`) - PDF/A forbids encryption | `PDF/A: an archive file is not encrypted` |

### What a PDF/A file gets

- The header `%PDF-1.7` and an identifier in the trailer.
- XMP metadata, uncompressed: PDF/A part 3, conformance B, and the entries of `set_info( )` with the same dates and producer as the information dictionary.
- An output intent with an sRGB profile of 988 bytes the library made itself.
- `/F 4` (print) on every annotation, a link too.

## Attachments

`attach( )` embeds a file into the document. A viewer lists it as an attachment; the bytes come out as they went in.

```abap
DATA(lo_pdf) = zabapdoc_cl_adoc_pdf_form=>build( zabapdoc_cl_adoc_pdf_form=>new_form( ) ).
lo_pdf->attach( name         = `items.csv`
                content      = cl_abap_codepage=>convert_to( |Item;Quantity\nPump;12\n| )
                mime         = `text/csv`
                description  = `The items as a table`
                relationship = `Supplement` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

A form is attached to through its document: `build( )` returns the document of the form, `render( )` of the document writes the file.

| Parameter | |
| --- | --- |
| `name` | The file name; required. A second file of the same name replaces the first |
| `content` | The bytes |
| `mime` | The media type; `application/octet-stream` without it |
| `description` | What the file is, for the viewer |
| `relationship` | How the file belongs to the document, as PDF/A-3 asks: `Source`, `Data`, `Alternative`, `Supplement` or `Unspecified` (the default) |

Each file is an embedded file stream with its media type, size and modification date, and a file specification with the name in UTF-16 and its relationship. The catalog lists the files by name, sorted, and in its `/AF` array - what PDF/A-3 and ZUGFeRD ask for. Attachments work with and without PDF/A.

An e-invoice is attached with `attach_invoice( )`, which also writes the metadata of the invoice - see [ZUGFeRD files](./zugferd).

## Reading the attachments of a PDF

`zabapdoc_cl_adoc_pdf_reader=>attachments( )` takes the bytes of a PDF file and returns the files embedded into it - of a file of this library or of any other program, such as the XML of a ZUGFeRD invoice you received:

```abap
" a file with an attachment - here one written a moment ago
DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( ).
lo_pdf->add_page( ).
lo_pdf->attach( name         = `items.csv`
                content      = cl_abap_codepage=>convert_to( |Item;Quantity\nPump;12\n| )
                mime         = `text/csv`
                description  = `The items as a table`
                relationship = `Supplement` ).
DATA(lv_pdf) = lo_pdf->render( ).

DATA(lt_attachment) = zabapdoc_cl_adoc_pdf_reader=>attachments( lv_pdf ).
LOOP AT lt_attachment INTO DATA(ls_attachment) WHERE mime = `text/csv`.
  DATA(lv_csv) = cl_abap_codepage=>convert_from( ls_attachment-content ).
ENDLOOP.
```

Each row of the result (`ty_t_attachment`) is one file:

| Component | Holds |
| --- | --- |
| `name` | The file name: `/UF` of the file specification, else `/F` |
| `mime` | The media type, `/Subtype` of the embedded file: `text/xml` |
| `description` | `/Desc` of the file specification |
| `relationship` | `/AFRelationship` (PDF/A-3): `Data`, `Alternative`, `Source`, ... |
| `content` | The bytes of the file, decoded |

- **Which files**: those of the catalog's `/EmbeddedFiles` name tree, in the order of the tree, then those of its `/AF` array that the tree does not have - each once. A file specification without an embedded file - a reference to a file outside the PDF - is left out. A PDF without attachments gives an empty table.
- **Names and descriptions** are decoded as the PDF writes them: UTF-16, UTF-8 or PDFDocEncoding, hex strings and escapes too.
- **The content** is decoded when it is written with FlateDecode, ASCII85Decode or ASCIIHexDecode, the filters the reader knows.
- **What the reader knows** of a file is what it knows to [import a page](./existing-pdf): cross-reference tables and streams, object streams and incremental updates.

`attachments( )` raises `zabapdoc_cx_adoc_pdf_error` for a file that is no PDF, an encrypted file, an attachment written with another filter, and a damaged name tree - a node that is no dictionary, a name without its file, a tree that refers back to itself.

The unit tests read back a file of `attach_invoice( )` - the XML byte for byte, its name, media type, relationship and description, compressed and not - and files written by pikepdf (qpdf) with an object stream, a cross-reference stream, a name tree below `/Kids`, PDFDocEncoding and a file in `/AF` only. Outside its unit tests the library read a ZUGFeRD file written by Mustang (PDFBox), and both kinds of files saved again by qpdf with object streams: the XML came back byte for byte.

## More metadata

`add_xmp( )` adds an `rdf:Description` element of your own to the XMP metadata of a PDF/A file - the way `attach_invoice( )` adds the properties of Factur-X. The text goes in as it is; nothing checks it.

## What is checked, and by what

The unit tests compare what the classes write, operator by operator - they do not validate a file. The files themselves were checked like this, as the library's `AGENTS.md` says:

| Part | Checked by |
| --- | --- |
| PDF/A-3b | **veraPDF** (inside Mustang) in the library's workflow [`pdf_validate.yaml`](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/.github/workflows/pdf_validate.yaml): [`pdf-validate.mjs`](https://github.com/abap-documents/abap-pdf/blob/55006954731cd3a65f051d97400086414ffd9eef/.github/scripts/pdf-validate.mjs) prints a form as PDF/A-3b with the transpiled classes - an embedded TrueType font, Polish and Greek, a GS1-128 barcode, a table with a Code 128 and a QR column, a bookmark - and veraPDF reports no failed assertion. Before that with qpdf/pikepdf and pypdf |
| PDF/A-3b with the built-in font | **veraPDF** in the same workflow, for the file of the unit test of `zabapdoc_cl_adoc_pdf_font_emb`: a page in DejaVu Sans and DejaVu Sans Bold, no font file read - compliant; poppler's `pdftotext` reads its lines back as they went in |
| Attachments | **pypdf**: the bytes come back as they went in. `attachments( )` reads the XML back from the Factur-X file of the workflow, byte for byte |
| A Factur-X file as a whole | **Mustang** in the same workflow, for a MINIMUM invoice attached to that form - see [ZUGFeRD files](./zugferd) |

So files of those kinds are valid for veraPDF. A form with other elements has not been through a validator: run your own files through one before you archive them. See [Testing](/get-started/testing) for what a green run of the library proves.

## What is not supported

- PDF/A-3b only - not the levels A or U, not PDF/A-1 or -2.
- A CMYK JPEG would need a CMYK output intent; the library writes an sRGB one. `render( )` raises for such an image: save it as RGB.
- Fields of a fillable form and encryption, as above.
- The PDF/A of [a page of an existing PDF](./existing-pdf) is not checked: its fonts are copied as they are.
- Reading an attachment written with another filter than FlateDecode, ASCII85Decode and ASCIIHexDecode, or the attachments of an encrypted file - `attachments( )` raises.
- Other scripts than the Latin ones in the built-in font - Greek, Cyrillic and every other script need a font file of your own.
