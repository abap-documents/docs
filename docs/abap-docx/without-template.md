# Creating a document without a template

After this page you can build a Word document in code - headings, paragraphs with bold, italic and underlined text, tables from internal tables, lists, images, a header and a footer - and get it as DOCX bytes.

## The shortest document

`zabapdoc_cl_adoc_docx=>create( )` returns an empty document of the class `zabapdoc_cl_adoc_docx_doc`.
Each method adds to the end of it and returns the document, so calls can be chained; `render( )` returns the DOCX as `xstring`:

<!-- picture: img/created.xml from lv_body -->
```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->heading( `Delivery note DN-4711`
  )->paragraph( `Delivered to <b>Example AG</b>, Sample Street 1` )->render( ).

" the body of the main document, without the page settings behind it
DATA(lv_body) = substring_before( val = substring_after( val = zabapdoc_cl_adoc_docx_pkg=>load( lv_docx
                                                               )->get_text( `word/document.xml` )
                                                         sub = `<w:body>` )
                                  sub = `<w:sectPr>` ).
```

`lv_body` is then a paragraph of the style `Heading1` and a paragraph of three runs, the middle one bold:

```xml
<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t xml:space="preserve">Delivery note DN-4711</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Delivered to </w:t></w:r><w:r><w:rPr><w:b/></w:rPr><w:t xml:space="preserve">Example AG</w:t></w:r><w:r><w:t xml:space="preserve">, Sample Street 1</w:t></w:r></w:p>
```

Save the bytes as a `.docx` file, or send them as the attachment of a mail.

## What can be added

| Method | Adds |
| --- | --- |
| `paragraph( text alignment style )` | A paragraph; `alignment` is `left` (the default), `center`, `right` or `justify`; `style` is a style id of `cs_style` (the default is `Normal`) |
| `heading( text level )` | A heading of level 1 (the default) to 3 |
| `page_break( )` | A page break: what follows starts on a new page |
| `table( data titles widths alignments )` | A table: a column per component of the rows, a row per row |
| `list( t_text numbered )` | A bulleted list, or with `numbered = abap_true` a numbered one |
| `image( content width height )` | A PNG or a JPEG in a paragraph of its own |
| `sections( blocks )` | For each block, what it has of a heading of level 1, paragraphs, and a table of one column inside a table of a single cell |
| `header( text alignment )`, `footer( text alignment )` | The header and the footer of every page |
| `render( )` | Returns the document as DOCX; it adds nothing |

The full signatures are in the [reference of `zabapdoc_cl_adoc_docx_doc`](/reference/abap-docx/zabapdoc_cl_adoc_docx_doc).

## Text and its markup

The text of `paragraph( )`, `heading( )`, `list( )`, `header( )` and `footer( )` may carry the markup the forms of [abap-pdf](/abap-pdf/) write:

| Markup | Does |
| --- | --- |
| `<b>` ... `</b>` | Bold |
| `<i>` ... `</i>` | Italic |
| `<u>` ... `</u>` | Underlined |
| `<br>`, `<br/>` or a line feed | A line break within the paragraph |

The tags may nest (`<b><i>both</i></b>`) and are counted: an end tag without its start is ignored, a start tag without its end lasts to the end of the text.
Upper and lower case and blanks inside a tag do not matter.
Any other `<` is text, and so are `&` and `>`: `Terms & conditions <apply>` arrives as that text.

`heading( )` takes a level from 1 to 3; a level below 1 is 1, above 3 is 3.
A title is a paragraph with the style `Title`: `paragraph( text = ... style = zabapdoc_cl_adoc_docx_doc=>cs_style-title )`.
An alignment other than `left`, `center`, `right` or `justify` (in any case) raises `zabapdoc_cx_adoc_docx_error`.

## Tables

`table( )` takes any internal table of flat rows.
Every component of the row type is a column - in the order of the components - and every row a row; a component that is a structure, a table or a reference is left out.
A table of rows without components, such as a `string_table`, has one column.

<!-- picture: img/created-table.txt from lv_cells -->
```abap
TYPES:
  BEGIN OF ty_s_item,
    posnr TYPE n LENGTH 6,
    matnr TYPE string,
    menge TYPE p LENGTH 8 DECIMALS 3,
    lfdat TYPE d,
  END OF ty_s_item,
  ty_t_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY.

DATA(lt_item) = VALUE ty_t_item( ( posnr = `000010` matnr = `A-100 Bracket` menge = `12` lfdat = `20261216` )
                                 ( posnr = `000020` matnr = |B-200 Cable\n5 m| menge = `2.5` lfdat = `20261218` ) ).

DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->table( data       = lt_item
            titles     = VALUE #( ( `Item` ) ( `Material` ) ( `Quantity` ) ( `Delivery date` ) )
            widths     = VALUE #( ( `20` ) ( `70` ) ( `35` ) ( `35` ) )
            alignments = VALUE #( ( `left` ) ( `left` ) ( `` ) ( `center` ) ) )->render( ).

" the cells as abap-docx reads them back, a row per line
DATA(lv_cells) = ``.
LOOP AT zabapdoc_cl_adoc_docx=>read( lv_docx )->tables( ) INTO DATA(lt_table).
  LOOP AT lt_table INTO DATA(lt_row).
    lv_cells = |{ lv_cells }\| { concat_lines_of( table = lt_row
                                                  sep   = ` | ` ) } \|\n|.
  ENDLOOP.
ENDLOOP.
```

`lv_cells` is then:

```text
| Item | Material | Quantity | Delivery date |
| 000010 | A-100 Bracket | 12 | 12/16/2026 |
| 000020 | B-200 Cable
5 m | 2.5 | 12/18/2026 |
```

| Parameter | Does |
| --- | --- |
| `data` | The rows. A table without rows and without titles adds nothing |
| `titles` | The texts of a header row, bold and marked to be repeated on every page; a column without a title gets an empty cell |
| `widths` | The width of each column in millimeters (type `zabapdoc_cl_adoc_docx_doc=>ty_t_mm`, one decimal). A column without a width gets 160 mm - the width between the margins - divided by the number of columns |
| `alignments` | `left`, `center` or `right` per column, in any case; an empty entry or a column without one is right for a number and left for any other value. Any other text raises `zabapdoc_cx_adoc_docx_error` |

A value is written by its type.
A date, a time and a number (`i`, `int8`, `p`, `f`, `decfloat16`, `decfloat34` and the short integers) are in the format of the user who runs the code - as `{NAME:date}`, `{NAME:time}` and `{NAME:number}` show them in a template: a number with as many decimals as it needs, here `12` and `2.5`; a date under the transpiler as `12/16/2026`.
Any other value is its text as it is (`000010` of an `n` field); a line feed in it is a line break in the cell, and markup in it is text.
The table has the style `Table Grid`, with a thin border around every cell.
When the document ends with a table, an empty paragraph follows it, as in a document Word writes.

## Lists

`list( )` writes a paragraph per text, with a bullet or - with `numbered = abap_true` - with `1.`, `2.`, `3.`:

```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->paragraph( `Please bring:`
  )->list( VALUE #( ( `the delivery note` ) ( `a <b>valid</b> ID` ) )
  )->paragraph( `Steps:`
  )->list( t_text   = VALUE #( ( `Check the seal` ) ( `Sign the receipt` ) )
           numbered = abap_true )->render( ).
```

Every numbered list starts at 1.
A list has one level; an item cannot hold a list of its own.
An empty table of texts adds nothing.

## Images

`image( )` puts a PNG or a JPEG into a paragraph of its own, in the size given in millimeters:

```abap
DATA(lv_logo) = CONV xstring( `89504E470D0A1A0A0000000D4948445200000004000000020802000000F0CAEA34`
                           && `000000104944415478DA633821A701470CC81C0072CA0871CCEC70D70000000049454E44AE426082` ).

DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->image( content = lv_logo
            width   = 40
  )->paragraph( `ACME GmbH` )->render( ).
```

| Given | The size of the image |
| --- | --- |
| `width` and `height` | Both as given |
| `width` or `height` | The other keeps the proportion of the image's pixels |
| Neither | Its pixels at 96 dpi: an image of 96 pixels is an inch (25.4 mm) wide |

The format is told by the first bytes, and the size in pixels is read from the image itself.
Bytes that are no PNG and no JPEG, or whose size cannot be read, raise `zabapdoc_cx_adoc_docx_error`.

## Header and footer

`header( )` and `footer( )` set the text of the header and the footer of every page.
In it, `{PAGE}` is the number of the page and `{PAGES}` the number of pages:

<!-- picture: img/created-footer.xml from lv_footer -->
```abap
DATA(lv_docx) = zabapdoc_cl_adoc_docx=>create(
  )->header( text      = `ACME GmbH - Sample Street 1 - 12345 Example Town`
             alignment = zabapdoc_cl_adoc_docx_doc=>cs_alignment-right
  )->footer( text      = `Page {PAGE} of {PAGES}`
             alignment = zabapdoc_cl_adoc_docx_doc=>cs_alignment-center
  )->paragraph( `Delivery note DN-4711` )->render( ).

DATA(lv_footer) = zabapdoc_cl_adoc_docx_pkg=>load( lv_docx )->get_text( `word/footer1.xml` ).
```

`lv_footer` is then:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:ftr xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><w:p><w:pPr><w:jc w:val="center"/></w:pPr><w:r><w:t xml:space="preserve">Page </w:t></w:r><w:fldSimple w:instr=" PAGE "><w:r><w:t>1</w:t></w:r></w:fldSimple><w:r><w:t xml:space="preserve"> of </w:t></w:r><w:fldSimple w:instr=" NUMPAGES "><w:r><w:t>1</w:t></w:r></w:fldSimple></w:p></w:ftr>
```

`{PAGE}` and `{PAGES}` become the fields `PAGE` and `NUMPAGES`, with `1` as the value they show until the program that opens the document updates them.
A second call of `header( )` or `footer( )` replaces the text of the first.
There is one header and one footer for all pages; a different first page or different odd and even pages cannot be set.

## The page and the styles

The page is A4 in portrait, with margins of 2.5 cm on every side.
The font is Arial at 11 pt; it is named, not embedded, so the program that shows the document takes Arial or the font it uses in its place.
The styles are defined in the document itself:

| Constant of `cs_style` | Style id | Name in Word | Used by |
| --- | --- | --- | --- |
| `normal` | `Normal` | Normal | `paragraph( )` without a style |
| `title` | `Title` | Title | `paragraph( )` with this style |
| `heading1` to `heading3` | `Heading1` to `Heading3` | heading 1 to heading 3 | `heading( )` |
| `list` | `ListParagraph` | List Paragraph | `list( )` |
| `table` | `TableGrid` | Table Grid | `table( )` |

Page size, margins, font and styles are fixed; abap-docx has no method that changes them.

## A document made here as a template

A text added here may hold placeholders, so a document made with `create( )` can be filled with [`fill( )`](./filling) - a template that is written in code instead of in Word.
`{PAGE}` and `{PAGES}` in a header or footer are fields once the document is made, so the other placeholders of a header or footer stay for `fill( )`.

The class `zabapdoc_cl_adoc_docx_demo` of the library does this: `template( )` builds a delivery note with `create( )` - a table of one row of placeholders between `{#T_ITEMS}` and `{/T_ITEMS}`, a condition, a footer with the page fields - `data( )` gives made-up data for it, and `document( )` fills the one with the other.
Save the bytes of `zabapdoc_cl_adoc_docx_demo=>document( )` as a `.docx` file to see a filled document without a template file.

## What the unit tests cover

The unit tests of abap-docx build documents with every method and check their parts, their XML and their text read back with `read( )`.
In a workflow of the library, each of them is validated against the XML schemas of ECMA-376, read back with python-docx and converted to PDF by LibreOffice.
A green run proves that the file is valid for those schemas and holds the text it should - not how it looks on a page.
