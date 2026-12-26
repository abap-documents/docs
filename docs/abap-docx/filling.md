# Filling a template

After this page you can fill the placeholders of a Word template with values, dates, amounts and quantities from a structure or an object, and find out which placeholders the data could not fill.

## A template with values

`zabapdoc_cl_adoc_docx=>fill( )` takes the template as `xstring` and the data, and returns the filled DOCX as `xstring`:

<!-- picture: img/order-values.xml from lv_xml -->
```abap
TYPES:
  BEGIN OF ty_s_customer,
    name TYPE string,
  END OF ty_s_customer,
  BEGIN OF ty_s_order,
    number   TYPE string,
    date     TYPE d,
    customer TYPE ty_s_customer,
    address  TYPE string,
    netwr    TYPE p LENGTH 15 DECIMALS 2,
    waers    TYPE c LENGTH 5,
  END OF ty_s_order.

DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:t>Order {NUMBER} of {DATE:date}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{CUSTOMER-NAME}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{ADDRESS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Total: {NETWR:amount:WAERS}</w:t></w:r></w:p>` ).

DATA(ls_order) = VALUE ty_s_order( number   = `4711`
                                   date     = `20261216`
                                   customer = VALUE #( name = `ACME GmbH` )
                                   address  = |Sample Street 1\n12345 Example Town|
                                   netwr    = `1234.50`
                                   waers    = `EUR` ).

DATA(lv_docx) = zabapdoc_cl_adoc_docx=>fill( template = lv_template
                                              data     = ls_order ).

DATA(lv_xml) = zabapdoc_cl_adoc_docx_pkg=>load( lv_docx )->get_text( `word/document.xml` ).
```

`zcl_sample_template` builds a DOCX in code instead of reading a file written in Word - see [Trying it without a Word file](./#trying-it-without-a-word-file):

::: details The class zcl_sample_template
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
    result = zabapdoc_cl_adoc_docx_context=>zip_pack( VALUE #(
      ( name    = `[Content_Types].xml`
        content = zabapdoc_cl_adoc_docx_context=>conv_get_xstring_by_string( lv_types ) )
      ( name    = `_rels/.rels`
        content = zabapdoc_cl_adoc_docx_context=>conv_get_xstring_by_string( lv_rels ) )
      ( name    = `word/document.xml`
        content = zabapdoc_cl_adoc_docx_context=>conv_get_xstring_by_string( lv_document ) ) ) ).
  ENDMETHOD.
ENDCLASS.
```
:::

Run under the transpiler of the unit tests, the main document of the result is:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">Order 4711 of 12/16/2026</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">ACME GmbH</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Sample Street 1</w:t><w:br/><w:t xml:space="preserve">12345 Example Town</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Total: 1234.50 EUR</w:t></w:r></w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

The date and the amount are in the format of the user who runs the code; under the transpiler that is `12/16/2026` and `1234.50`.
The line break in `ADDRESS` became a break (`w:br`) inside the paragraph.

## The placeholders

A placeholder is a name in braces: `{NAME}`.
The name starts with a letter or `_` and holds letters, digits, `_` and `-`; upper and lower case are the same.

| In the template | Is replaced by |
| --- | --- |
| `{NAME}` | The value of the component `NAME` as text, without a format |
| `{CUSTOMER-NAME}` | The component `NAME` of the structure `CUSTOMER` - a dash goes one level down, as often as needed |
| `{NAME:date}` | A date in the user's format |
| `{NAME:time}` | A time in the user's format |
| `{NAME:number}` | A number in the user's format, with as many decimals as the value has, without zeros at the end |
| `{NAME:number:2}` | The same with 2 decimals (at most two digits) |
| `{NAME:amount:WAERS}` | An amount with the decimals of the currency in the component `WAERS`, and the currency code behind it after a blank |
| `{NAME:amount:EUR}` | The same with the currency written as it is - when the data has no component `EUR` |
| `{NAME:quantity:MEINS}` | A quantity with the decimals of the unit in the component `MEINS`, and the unit behind it after a blank |

The formats are those of the forms of [abap-pdf](/abap-pdf/), through the same method of the context class.
A date may also stand in a text or a number field when it is eight digits (`20261216`), a time when it is six (`143005`).
The decimals of a currency come from table `TCURX` (on ABAP Cloud `I_Currency`), those of a unit from `T006` (`I_UnitOfMeasure`).

Placeholders that start with `#`, `?`, `!` or `/` repeat and remove parts of the template - see [Repeats and conditions](./repeats-conditions).
A picture whose alternative text is a placeholder such as `{LOGO}` is replaced by an image of the data - see [Images in a template](./images).

## The data

`data` is a structure, or an object whose public instance attributes are the values.
Private and protected attributes, static attributes and constants of an object are not values.
A component that is a structure, a table or a reference is no value either: `{CUSTOMER}` stays as it is, `{CUSTOMER-NAME}` is filled.

A value is escaped for XML: `Terms & conditions <apply>` arrives in the document as that text.
A line break in a value - line feed, carriage return, or both - is a line break in the document, in the same paragraph and with the same formatting.

## Where placeholders are found

`fill( )` fills the main document and the parts it refers to as headers, footers, footnotes and endnotes.
Text boxes and pictures are filled where they stand in one of these parts.
A placeholder takes the formatting of the text it stands in; when Word stored it in several pieces of different formatting, the formatting of its first piece - see [Writing a template in Word](./writing-templates).
A part in which nothing was changed goes into the result byte for byte.

## A name the data has no component for

A placeholder that cannot be filled stays in the document as it is written, braces and all.
That is the case when the data has no component of that name, when the component is no value, when a value does not fit its format (`{TEXT:date}` for the text `no date`), and for a format abap-docx does not know (`{NAME:upper}`).
A picture whose image cannot be put in stays as well - see [How a picture is replaced](./images#how-a-picture-is-replaced).
`fill( )` raises nothing for it.

`zabapdoc_cl_adoc_docx=>fill_with_log( )` fills the same way and tells which placeholders stayed.
It returns an object of `zabapdoc_cl_adoc_docx_tpl`: `document( )` is the filled DOCX, `missing( )` the placeholders that stayed.

<!-- picture: img/missing.txt from lv_missing -->
```abap
TYPES:
  BEGIN OF ty_s_letter,
    name TYPE string,
    text TYPE string,
  END OF ty_s_letter.

DATA(lo_filled) = zabapdoc_cl_adoc_docx=>fill_with_log(
  template = zcl_sample_template=>build(
    `<w:p><w:r><w:t>Dear {NAME}, {UNKNOWN} {TEXT:date} {NAME} {UNKNOWN}</w:t></w:r></w:p>` )
  data     = VALUE ty_s_letter( name = `Example AG`
                                text = `no date` ) ).

DATA(lv_docx) = lo_filled->document( ).
DATA(lv_missing) = concat_lines_of( table = lo_filled->missing( )
                                    sep   = `, ` ).
```

`lv_missing` is then:

```text
{UNKNOWN}, {TEXT:date}
```

Each placeholder is listed once, as it is written, in the order of the parts; within a part, those inside a repeat or a condition come before those of the text around it.
`missing( )` is empty when every placeholder got its value.

## Errors

`fill( )` and `fill_with_log( )` raise `zabapdoc_cx_adoc_docx_error` when the template is no DOCX: no ZIP, no `[Content_Types].xml`, or no main document - and when a tag of a part they fill is not closed.
The exception inherits from `cx_no_check`, so a method that calls `fill( )` need not declare it:

<!-- picture: img/error.txt from lv_text -->
```abap
TYPES:
  BEGIN OF ty_s_note,
    name TYPE string,
  END OF ty_s_note.

DATA lv_text TYPE string.
TRY.
    DATA(lv_docx) = zabapdoc_cl_adoc_docx=>fill(
      template = zabapdoc_cl_adoc_docx_context=>conv_get_xstring_by_string( `no document` )
      data     = VALUE ty_s_note( name = `ACME GmbH` ) ).
  CATCH zabapdoc_cx_adoc_docx_error INTO DATA(lx_error).
    lv_text = lx_error->get_text( ).
ENDTRY.
```

`lv_text` is then:

```text
DOCX_PACKAGE - the data is no ZIP archive
ZIP_PARSE_ERROR - the data is no ZIP archive
```

The text of the exception is followed by that of the exception it was raised for, here one of the ZIP.
