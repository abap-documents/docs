# Writing a template in Word

After this page you can write a template in Word whose placeholders abap-docx finds, list the placeholders a template uses, and check a template against the data it is filled with.

## The rules in short

- Save the template as **Word Document (\*.docx)**.
- Type every placeholder in one go, in braces, without blanks: `{CUSTOMER-NAME}`.
- Give every placeholder one formatting; the value takes the formatting of its first character.
- Put nothing inside a placeholder: no tab, line break, picture, field, hyperlink, bookmark, comment or tracked change.
- Put the markers of a [repeat or a condition](./repeats-conditions) in one paragraph, in one table row, or in two paragraphs of their own at the same level.
- For an image, insert a picture as a stand-in and set its alternative text to the placeholder - see [Images in a template](./images).
- List the placeholders with `placeholders( )`, and fill the template once with test data and look at `missing( )` - see [below](#listing-the-placeholders-of-a-template).

## How Word stores a placeholder

Word stores the text of a paragraph in pieces of equal formatting, called runs.
It often splits a placeholder that was typed in one go: the spelling checker marks a part of it, or a part was once formatted differently.
`{NAME}` may then be stored as `{`, `NA` and `ME}` - three runs with proofing marks between them.

abap-docx joins those pieces before it looks for placeholders.
Within a paragraph, the runs a placeholder spans are joined when nothing but proofing marks stands between them.
The text of the placeholder moves into the run of its first piece and takes that run's formatting; runs that are left empty are removed.
Text in the last run behind the placeholder stays where it is, with its own formatting.
Runs that hold no part of a split placeholder are not touched.

<!-- picture: img/joined.xml from lv_xml -->
```abap
TYPES:
  BEGIN OF ty_s_letter,
    name TYPE string,
  END OF ty_s_letter.

" {NAME} in three runs: bold, bold with a language, bold without proofing
DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">Dear {</w:t></w:r>`
  && `<w:proofErr w:type="spellStart"/>`
  && `<w:r><w:rPr><w:b/><w:lang w:val="en-GB"/></w:rPr><w:t>NA</w:t></w:r>`
  && `<w:proofErr w:type="spellEnd"/>`
  && `<w:r><w:rPr><w:b/><w:noProof/></w:rPr><w:t>ME},</w:t></w:r></w:p>` ).

DATA(lv_xml) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>fill( template = lv_template
                                data     = VALUE ty_s_letter( name = `ACME GmbH` ) ) )->get_text( `word/document.xml` ).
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

The value stands in the first run, bold; the comma stays in the third run with its own formatting:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">Dear ACME GmbH</w:t></w:r><w:r><w:rPr><w:b/><w:noProof/></w:rPr><w:t xml:space="preserve">,</w:t></w:r></w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

The second run, now empty, and the proofing marks are gone.

## What keeps a placeholder from being found

The pieces are joined only where a placeholder runs through plain text.
A placeholder is not found, and stays in the document as it is, when

- a tab, a line break, a picture or a field stands inside it,
- it starts or ends inside a hyperlink, or a tracked change stands between two of its pieces,
- its name holds a blank or a character other than letters, digits, `_` and `-`, or does not start with a letter or `_`.

Such a placeholder is not listed by `missing( )` either, since abap-docx does not see it.
Proofing marks and the marks of a bookmark or a comment do no harm: Word leaves the bookmark `_GoBack` where the last edit was, also in the middle of a name.
A text in braces that is no placeholder - `{ see below }` - stays as it is.

## Placeholders in headers, footers and notes

Placeholders are filled in the body, in headers and footers, in footnotes and endnotes, and in text boxes in any of these.
The alternative text of a picture is a placeholder for an image, not for a text - see [Images in a template](./images).
Elsewhere - in comments, in the document properties, in a chart - a placeholder is not filled.

## The form of the file

abap-docx reads the form of DOCX that Word writes by default, the Transitional form of ECMA-376.
A document saved as **Strict Open XML Document** refers to its main document by another relationship type, and `fill( )` raises `zabapdoc_cx_adoc_docx_error` for it, with a text that names the Strict form.
A template of Word (`.dotx`, `.dotm`) is read as well; the result is a document.
The old binary format `.doc` is no DOCX and is not read.

What abap-docx does not know - styles, settings, themes, fonts, extensions of later Word versions - goes into the result unchanged.

## Listing the placeholders of a template

`zabapdoc_cl_adoc_docx=>read( )` opens a template, and the `placeholders( )` of the reader lists every placeholder it uses, with what it is - without any data:

<!-- picture: img/placeholders.txt from lv_result -->
```abap
DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:t>Order {NUMBER} of {DATE:date}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{?NOTE}Note: {NOTE}{/NOTE}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{#T_ITEMS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{MATNR}: {MENGE:quantity:MEINS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Serial numbers: {#T_SERIALS}{SERNR} {/T_SERIALS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{/T_ITEMS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Total: {</w:t></w:r><w:proofErr w:type="spellStart"/>`
  && `<w:r><w:t>NETWR:amount:WAERS}</w:t></w:r></w:p>` ).

DATA(lv_result) = ``.
LOOP AT zabapdoc_cl_adoc_docx=>read( lv_template )->placeholders( ) INTO DATA(ls_placeholder).
  lv_result = |{ lv_result }\| { ls_placeholder-name } \| { ls_placeholder-format } \| |
           && |{ ls_placeholder-kind } \| { ls_placeholder-table } \|\n|.
ENDLOOP.
```

`lv_result` is then - name, format, kind and table of each placeholder:

```text
| NUMBER |  | value |  |
| DATE | date | value |  |
| NOTE |  | condition |  |
| NOTE |  | value |  |
| T_ITEMS |  | repeat |  |
| MATNR |  | value | T_ITEMS |
| MENGE | quantity:MEINS | value | T_ITEMS |
| T_SERIALS |  | repeat | T_ITEMS |
| SERNR |  | value | T_SERIALS |
| NETWR | amount:WAERS | value |  |
```

`placeholders( )` returns a table of `zabapdoc_cl_adoc_docx_reader=>ty_t_placeholder`:

| Component | Holds |
| --- | --- |
| `name` | The name as it is written, without braces and marker: `CUSTOMER-NAME`, `T_ITEMS` |
| `format` | What follows the name behind the first colon: `date`, `amount:WAERS`; empty for none |
| `kind` | `value` (`{NAME}`), `repeat` (`{#NAME}`), `condition` (`{?NAME}` and `{!NAME}`) or `image` (a picture with the alternative text `{NAME}`) - the constants of `zabapdoc_cl_adoc_docx_reader=>cs_placeholder` |
| `table` | For a placeholder inside a repeat, the table of the innermost repeat around it; for a repeat inside a repeat, the outer table. A condition does not count: `NOTE` inside `{?NOTE}` has none |

The placeholders are read where `fill( )` looks for them - the body, headers, footers, footnotes, endnotes and the text boxes in them - after the pieces are joined as `fill( )` joins them, so `{NETWR:amount:WAERS}` above is found although it stands in two runs.
They are listed in the order of the parts and of their text, each name once for the same format, kind and table; `NOTE` is listed twice above, as a condition and as a value.
End markers (`{/NAME}`) are not listed.

What `placeholders( )` does not tell:

- The components a format names: `WAERS` and `MEINS` are not listed, though the data needs them.
- Whether the template is right: a start marker without its end, or markers where no [shape](./repeats-conditions#the-three-shapes-of-a-repeat) fits, are listed like any other.
- A placeholder that `fill( )` does not see either - one split by a tab or a hyperlink - is not listed; see [above](#what-keeps-a-placeholder-from-being-found).

## Checking a template against the data

`fill_with_log( )` fills the template and `missing( )` lists every placeholder that stayed.
Filled with complete test data, a template whose `missing( )` is empty has no placeholder the data cannot fill, apart from the parts of [`{!NAME}`](./repeats-conditions#conditions) - a check that fits well into a unit test of your own:

```abap
CLASS zcl_template_check DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! The placeholders of a template that the data cannot fill
    "! @parameter template | the DOCX written in Word
    "! @parameter data     | test data with every component set
    "! @parameter result   | the placeholders as they are written; empty when every one is filled
    CLASS-METHODS unfilled
      IMPORTING
        template      TYPE xstring
        data          TYPE any
      RETURNING
        VALUE(result) TYPE string_table.
ENDCLASS.

CLASS zcl_template_check IMPLEMENTATION.
  METHOD unfilled.
    result = zabapdoc_cl_adoc_docx=>fill_with_log( template = template
                                                    data     = data )->missing( ).
  ENDMETHOD.
ENDCLASS.
```

`missing( )` names the placeholders the data cannot fill, not every placeholder of the template.
A placeholder inside a repeat with no rows, or inside a condition that removes its part, is never looked at - so the test data should have at least one row in every table and a value in every field.
The part between `{!NAME}` and `{/NAME}` is kept only when `NAME` is initial, so it needs a second check with data that leaves `NAME` empty.
[`placeholders( )`](#listing-the-placeholders-of-a-template) lists them all, data or not.

## What the unit tests cover

The unit tests of abap-docx fill templates written by hand as XML, among them one that stores a placeholder in three runs the way Word does.
Templates saved by Word itself are not yet among the test files of the library.
