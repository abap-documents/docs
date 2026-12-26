# Reading a document

After this page you can read the text, the paragraph styles, the tables and the title and author of a Word document in ABAP, and set its title and author.

## The text of a document

`zabapdoc_cl_adoc_docx=>read( )` takes a DOCX as `xstring` and returns a reader of the class `zabapdoc_cl_adoc_docx_reader`.
Its `text( )` is the text of the body, a line feed between two paragraphs:

<!-- picture: img/read-text.txt from lv_text -->
```abap
" a document to read - made with create( ) here, so that the example runs without a file
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->paragraph( text  = `Delivery note DN-4711`
                style = zabapdoc_cl_adoc_docx_doc=>cs_style-title
  )->heading( `Example AG`
  )->paragraph( `Sample Street 1<br>12345 Example Town`
  )->table( data   = VALUE string_table( ( `A-100 Bracket` ) ( `B-200 Cable` ) )
            titles = VALUE #( ( `Material` ) )
  )->list( VALUE #( ( `Check the seal` ) ( `Sign the receipt` ) ) )->render( ).

DATA(lv_text) = zabapdoc_cl_adoc_docx=>read( lv_docx )->text( ).
```

`lv_text` is then:

```text
Delivery note DN-4711
Example AG
Sample Street 1
12345 Example Town
Check the seal
Sign the receipt
```

The line break in the address is a line feed as well, so five paragraphs give six lines.
The table is not in it: `text( )` and `paragraphs( )` read the paragraphs of the body, [`tables( )`](#tables) the tables.

## The reader

| Method | Returns |
| --- | --- |
| `paragraphs( )` | Every paragraph of the body in its order: its text and the name of its style |
| `text( )` | The text of those paragraphs as one string, a line feed between two |
| `tables( )` | Every table of the body as rows of cells of text |
| `placeholders( )` | The placeholders a template uses - see [Writing a template in Word](./writing-templates#listing-the-placeholders-of-a-template) |
| `properties( )` | Title, author, created and changed |

The full signatures are in the [reference of `zabapdoc_cl_adoc_docx_reader`](/reference/abap-docx/zabapdoc_cl_adoc_docx_reader).

## Paragraphs and their styles

`paragraphs( )` returns a table of `zabapdoc_cl_adoc_docx_reader=>ty_t_paragraph`: for every paragraph its `text` and its `style`.
With the document of the first example:

<!-- picture: img/read-paragraphs.txt from lv_result -->
```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->paragraph( text  = `Delivery note DN-4711`
                style = zabapdoc_cl_adoc_docx_doc=>cs_style-title
  )->heading( `Example AG`
  )->paragraph( `Sample Street 1<br>12345 Example Town`
  )->table( data   = VALUE string_table( ( `A-100 Bracket` ) ( `B-200 Cable` ) )
            titles = VALUE #( ( `Material` ) )
  )->list( VALUE #( ( `Check the seal` ) ( `Sign the receipt` ) ) )->render( ).

DATA(lv_result) = ``.
LOOP AT zabapdoc_cl_adoc_docx=>read( lv_docx )->paragraphs( ) INTO DATA(ls_paragraph).
  lv_result = |{ lv_result }{ ls_paragraph-style }: { replace( val  = ls_paragraph-text
                                                                sub  = |\n|
                                                                with = ` / `
                                                                occ  = 0 ) }\n|.
ENDLOOP.
```

`lv_result` is then - a line break shown as ` / `:

```text
Title: Delivery note DN-4711
heading 1: Example AG
Normal: Sample Street 1 / 12345 Example Town
List Paragraph: Check the seal
List Paragraph: Sign the receipt
```

The style is its name as the document's style definitions give it - the name Word shows, such as `heading 1` for the style id `Heading1`.
A paragraph without a style of its own has the name of the document's default paragraph style, usually `Normal`.
A style id the document does not define is given as the id; in a document without style definitions, a paragraph without a style of its own has an empty style.

What the text of a paragraph is:

| In the paragraph | In the text |
| --- | --- |
| Text, also in a hyperlink or a field | The text, `&amp;` and other references resolved |
| A tab | A tab character |
| A line break (`w:br`, `w:cr`) | A line feed |
| Deleted text of a tracked change (`w:delText`) | Nothing |
| A text box | Nothing - its paragraphs are not read |
| A picture | Nothing |

A paragraph of the body is one that stands in the body itself, also inside a content control of the body.
Paragraphs of tables, text boxes, headers, footers, footnotes and endnotes are not read by `paragraphs( )` and `text( )`.

## Tables

`tables( )` returns every table of the body in its order, as a table of `zabapdoc_cl_adoc_docx_reader=>ty_t_tables`: a table is rows, a row is a `string_table` of cells.

<!-- picture: img/read-tables.txt from lv_result -->
```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->paragraph( text  = `Delivery note DN-4711`
                style = zabapdoc_cl_adoc_docx_doc=>cs_style-title
  )->heading( `Example AG`
  )->paragraph( `Sample Street 1<br>12345 Example Town`
  )->table( data   = VALUE string_table( ( `A-100 Bracket` ) ( `B-200 Cable` ) )
            titles = VALUE #( ( `Material` ) )
  )->list( VALUE #( ( `Check the seal` ) ( `Sign the receipt` ) ) )->render( ).

DATA(lv_result) = ``.
LOOP AT zabapdoc_cl_adoc_docx=>read( lv_docx )->tables( ) INTO DATA(lt_table).
  lv_result = |{ lv_result }Table { sy-tabix }\n|.
  LOOP AT lt_table INTO DATA(lt_row).
    lv_result = |{ lv_result }\| { concat_lines_of( table = lt_row
                                                    sep   = ` | ` ) } \|\n|.
  ENDLOOP.
ENDLOOP.
```

`lv_result` is then:

```text
Table 1
| Material |
| A-100 Bracket |
| B-200 Cable |
```

The text of a cell is the text of its paragraphs, a line feed between two; a table inside a cell is no part of it, and is not returned as a table of its own.
Merged cells keep the grid: a cell merged across columns gives its text and an empty cell for every further column, and a cell that continues a merge down the rows is empty - the text stands once, in the first cell of the merge.
The unit tests show this for a table whose header spans two columns and whose first column is merged down two rows.

Read back, the table of a filled template has the rows the data gave it, so a test of your own can check what `fill( )` wrote:

```abap
CLASS zcl_delivery_check DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! The rows of the first table of a document
    "! @parameter docx   | the DOCX
    "! @parameter result | its rows, the header row included; none when the document has no table
    CLASS-METHODS rows
      IMPORTING
        docx          TYPE xstring
      RETURNING
        VALUE(result) TYPE zabapdoc_cl_adoc_docx_reader=>ty_t_table.
ENDCLASS.

CLASS zcl_delivery_check IMPLEMENTATION.
  METHOD rows.
    DATA(lt_tables) = zabapdoc_cl_adoc_docx=>read( docx )->tables( ).
    IF lt_tables IS NOT INITIAL.
      result = lt_tables[ 1 ].
    ENDIF.
  ENDMETHOD.
ENDCLASS.
```

## Title and author

`properties( )` reads the core properties of the document - what Word shows as title, author, created and last modified - into a structure of `zabapdoc_cl_adoc_docx_reader=>ty_s_properties`.
`zabapdoc_cl_adoc_docx=>set_properties( )` sets them and returns the changed DOCX:

<!-- picture: img/read-properties.txt from lv_result -->
```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>set_properties(
  docx       = zabapdoc_cl_adoc_docx=>create( )->paragraph( `Thank you for your order.` )->render( )
  properties = VALUE #( title   = `Order confirmation 4711`
                        author  = `ACME GmbH`
                        created = `20261216090000` ) ).

DATA(ls_properties) = zabapdoc_cl_adoc_docx=>read( lv_docx )->properties( ).
DATA(lv_result) = |Title: { ls_properties-title }\n|
               && |Author: { ls_properties-author }\n|
               && |Created: { ls_properties-created }\n|
               && |Changed: { ls_properties-changed }|.
```

`lv_result` is then - `changed` was not set, so it is initial:

```text
Title: Order confirmation 4711
Author: ACME GmbH
Created: 20261216090000
Changed: 0
```

| Component | Property | Type |
| --- | --- | --- |
| `title` | `dc:title` | `string` |
| `author` | `dc:creator` - in Word the author | `string` |
| `created` | `dcterms:created` | `timestamp`, UTC |
| `changed` | `dcterms:modified` | `timestamp`, UTC |

`set_properties( )` writes only the components that are not initial; the others stay as the document has them.
A document without core properties - as `create( )` makes it - gets the part `docProps/core.xml`.
`properties( )` returns an initial structure for a document without core properties, and an initial time stamp for a date it cannot read.
Other properties, such as the subject, the keywords or custom properties, are neither read nor set.

## Errors

`read( )` raises `zabapdoc_cx_adoc_docx_error` when the bytes are no ZIP or hold no `[Content_Types].xml`, when the package has no main document - also for a DOCX in the Strict form, see [The form of the file](./writing-templates#the-form-of-the-file) - or when a tag of the main document is not closed.
The methods of the reader raise it when a tag of another part they read - the styles, a header, the core properties - is not closed.
`set_properties( )` raises it when the bytes are no ZIP or hold no `[Content_Types].xml`, or when a tag of the core properties is not closed.

## What the unit tests cover

The unit tests of abap-docx read a document written by hand as XML - a title, headings, a tab, a line break, a hyperlink, a text box, a content control and a table with merged cells - and documents made by `fill( )` and `create( )`.
A document saved by Word itself is not yet among the test files of the library.
