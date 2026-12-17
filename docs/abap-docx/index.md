---
title: abap-docx
---

# Overview

abap-docx fills a Word template with the data of an ABAP structure or object, creates a Word document without a template, and reads the text and tables of a document - in plain ABAP, without Office, OLE or a cloud service.

A letter, a contract or a certificate is written in Word by whoever owns its wording.
The template holds placeholders such as `{NAME}`; the system fills them in.
A change of the wording is a change of the template, not of the code.

## The shortest template that is filled

The template is a DOCX file with the paragraph `Dear {NAME},`.
The code hands its bytes and a structure to `zabaputil_cl_util_docx=>fill( )` and gets the filled DOCX back:

```abap
CLASS zcl_order_letter DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    TYPES:
      BEGIN OF ty_s_letter,
        name TYPE string,
      END OF ty_s_letter.

    "! @parameter template | the DOCX written in Word
    "! @parameter result   | the filled DOCX
    CLASS-METHODS letter
      IMPORTING
        template      TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_order_letter IMPLEMENTATION.
  METHOD letter.
    result = zabaputil_cl_util_docx=>fill( template = template
                                           data     = VALUE ty_s_letter( name = `ACME GmbH` ) ).
  ENDMETHOD.
ENDCLASS.
```

`{NAME}` is the component `NAME` of the data, so the paragraph reads `Dear ACME GmbH,`.
Everything else in the template - its layout, styles, headers and pictures - stays as it was.

## Where the template comes from

A template is bytes: abap-docx neither stores nor loads it.
Where it is kept is up to the caller - for example in the MIME repository of the system, in a table, or as a file the user uploads.
Read from the MIME repository, it looks like this:

<!-- fragment: reads the template with an SAP API of the system; the URL is made up -->
```abap
DATA lv_template TYPE xstring.
cl_mime_repository_api=>get_api( )->get( EXPORTING i_url     = `/SAP/PUBLIC/ACME/order_letter.docx`
                                          IMPORTING e_content = lv_template ).
DATA(lv_docx) = zcl_order_letter=>letter( lv_template ).
```

## Trying it without a Word file

A unit test cannot read a file of the library, so the unit tests of abap-docx hold their templates as bytes or build them in code, as a ZIP of the three parts every DOCX has.
The class below builds them in code, so that the examples of this chapter run as they are.
It stands in for a template written in Word; the `body` is the WordprocessingML of the paragraphs.

```abap
CLASS zcl_sample_template DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! A DOCX of one main document - a stand-in for a template written in Word
    "! @parameter body   | the paragraphs and tables, as WordprocessingML
    "! @parameter result | the DOCX
    CLASS-METHODS build
      IMPORTING
        body          TYPE string
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_sample_template IMPLEMENTATION.
  METHOD build.
    DATA(lv_types) = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`
      && `<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">`
      && `<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>`
      && `<Default Extension="xml" ContentType="application/xml"/>`
      && `<Override PartName="/word/document.xml"`
      && ` ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>`
      && `</Types>`.
    DATA(lv_rels) = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`
      && `<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">`
      && `<Relationship Id="rId1" Target="word/document.xml"`
      && ` Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument"/>`
      && `</Relationships>`.
    DATA(lv_document) = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>`
      && `<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>`
      && body
      && `<w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>`.
    result = zabaputil_cl_util_docx_context=>zip_pack( VALUE #(
      ( name    = `[Content_Types].xml`
        content = zabaputil_cl_util_docx_context=>conv_get_xstring_by_string( lv_types ) )
      ( name    = `_rels/.rels`
        content = zabaputil_cl_util_docx_context=>conv_get_xstring_by_string( lv_rels ) )
      ( name    = `word/document.xml`
        content = zabaputil_cl_util_docx_context=>conv_get_xstring_by_string( lv_document ) ) ) ).
  ENDMETHOD.
ENDCLASS.
```

`zabaputil_cl_util_docx_context` is the class through which abap-docx reaches the system (here: the ZIP).
With it, the letter is filled and its main document read back:

<!-- picture: img/letter.xml from lv_xml -->
```abap
DATA(lv_template) = zcl_sample_template=>build(
  `<w:p><w:r><w:t>Dear {NAME},</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Thank you for your order.</w:t></w:r></w:p>` ).

DATA(lv_docx) = zcl_order_letter=>letter( lv_template ).

DATA(lv_xml) = zabaputil_cl_util_docx_pkg=>load( lv_docx )->get_text( `word/document.xml` ).
```

`lv_xml` is then:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">Dear ACME GmbH,</w:t></w:r></w:p><w:p><w:r><w:t>Thank you for your order.</w:t></w:r></w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

The placeholder is replaced and the second paragraph is unchanged.

A template can also be built with the classes themselves - see [Creating a document without a template](./without-template).
The class `zabaputil_cl_util_docx_demo` of the library does that for a delivery note: `template( )` builds it, `data( )` gives made-up data for it, and `document( )` returns the filled DOCX - save its bytes as a `.docx` file to see a result without a Word file.

## In this chapter

| Task | Where |
| --- | --- |
| Fill a template: values and their formats | [Filling a template](./filling) |
| Repeat a table row, a paragraph or a block per row of a table; keep or remove a part by a condition | [Repeats and conditions](./repeats-conditions) |
| Replace a picture of the template by an image from the data | [Images in a template](./images) |
| Write the template so that every placeholder is found; list the placeholders it uses | [Writing a template in Word](./writing-templates) |
| Build a document in code: headings, paragraphs, tables, lists, images, header and footer | [Creating a document without a template](./without-template) |
| Read the text, the tables and the properties of a document | [Reading a document](./reading) |
| What abap-docx does not do | [What is not supported](./not-supported) |

The public methods with their full signatures are in the [reference of `zabaputil_cl_util_docx`](/reference/abap-docx/zabaputil_cl_util_docx): `fill( )`, `fill_with_log( )`, `create( )`, `read( )` and `set_properties( )`.
abap-docx is installed with abapGit like every library of the family - see [Installation](/get-started/).
`main` runs on ABAP Cloud and on Standard ABAP from 7.50 on; see [Releases](/get-started/releases) for the branch `702`.

## How it is checked

The unit tests run under a transpiler to JavaScript, not on an SAP system - see [Testing](/get-started/testing).
Every document the unit tests write is also checked in a workflow of the library: validated against the XML schemas of ECMA-376, read back with python-docx, and converted to PDF by LibreOffice.
A green run proves that the file is valid for those schemas and holds the text it should - not how it looks on a page.
