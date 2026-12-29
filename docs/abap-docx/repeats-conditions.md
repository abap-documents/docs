# Repeats and conditions

After this page you can repeat a table row, a text or a block of a template once per row of an internal table, nest such repeats, and keep or remove a part of the template depending on a value.

## A table row per item

A table in the template has a row that starts with `{#T_ITEMS}` and ends with `{/T_ITEMS}`. The two markers may also stand in two rows of the table: these rows and those between them are then repeated together.
`fill( )` writes that row once for every row of the table `T_ITEMS` of the data; inside it, `{POSNR}` is the component `POSNR` of the row:

<!-- picture: img/table-row.xml from lv_xml -->
```abap
TYPES:
  BEGIN OF ty_s_item,
    posnr TYPE n LENGTH 6,
    matnr TYPE string,
    menge TYPE i,
  END OF ty_s_item,
  ty_t_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY,
  BEGIN OF ty_s_delivery,
    number  TYPE string,
    t_items TYPE ty_t_item,
  END OF ty_s_delivery.

DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:t>Delivery note {NUMBER}</w:t></w:r></w:p>`
  && `<w:tbl>`
  && `<w:tr><w:tc><w:p><w:r><w:t>Item</w:t></w:r></w:p></w:tc>`
  && `<w:tc><w:p><w:r><w:t>Material</w:t></w:r></w:p></w:tc>`
  && `<w:tc><w:p><w:r><w:t>Quantity</w:t></w:r></w:p></w:tc></w:tr>`
  && `<w:tr><w:tc><w:p><w:r><w:t>{#T_ITEMS}{POSNR}</w:t></w:r></w:p></w:tc>`
  && `<w:tc><w:p><w:r><w:t>{MATNR}</w:t></w:r></w:p></w:tc>`
  && `<w:tc><w:p><w:r><w:t>{MENGE}{/T_ITEMS}</w:t></w:r></w:p></w:tc></w:tr>`
  && `</w:tbl>` ).

DATA(lv_docx) = zabapdoc_cl_adoc_docx=>fill(
  template = lv_template
  data     = VALUE ty_s_delivery( number  = `DN-4711`
                                  t_items = VALUE #( ( posnr = `000010` matnr = `A-100` menge = 3 )
                                                     ( posnr = `000020` matnr = `B-200` menge = 7 ) ) ) ).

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

The main document of the result - the header row once, the row of the markers twice, the markers gone:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">Delivery note DN-4711</w:t></w:r></w:p><w:tbl><w:tr><w:tc><w:p><w:r><w:t>Item</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Material</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Quantity</w:t></w:r></w:p></w:tc></w:tr><w:tr><w:tc><w:p><w:r><w:t xml:space="preserve">000010</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t xml:space="preserve">A-100</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t xml:space="preserve">3</w:t></w:r></w:p></w:tc></w:tr><w:tr><w:tc><w:p><w:r><w:t xml:space="preserve">000020</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t xml:space="preserve">B-200</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t xml:space="preserve">7</w:t></w:r></w:p></w:tc></w:tr></w:tbl><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

## The three shapes of a repeat

What is repeated depends on where the two markers stand.
abap-docx tries the shapes in this order:

| The markers stand | What is repeated | What happens to the markers |
| --- | --- | --- |
| In one paragraph (also in a table cell) | The text between them | Removed; the text before and after them stays |
| In one table row - in two cells, or in two paragraphs of one cell | The row | Their text is removed, their paragraphs stay - so a table of one column repeats its row |
| In two paragraphs with the same parent (the body, one cell, a text box) | The paragraphs and tables between those two paragraphs | The two paragraphs are removed |

In the first shape, each marker is first moved into a piece of text of its own with the formatting it stood in, so the text between the markers keeps its formatting.

A table with no rows leaves nothing: no text, no row, no paragraph.
A table in the document that loses its last row this way is removed as a whole.
A table cell that loses its last paragraph gets an empty paragraph.

## A block per item, a repeat inside a repeat

Inside a repeat, a name is looked up in the row first, then in the data around it - so `{NAME}` of the delivery can stand inside the block of an item.
A table that is a component of the row can be repeated again inside; the unit tests cover two levels.
A picture inside a repeat gets the image of its row - see [An image per row](./images#an-image-per-row).

<!-- picture: img/nested.xml from lv_xml -->
```abap
TYPES:
  BEGIN OF ty_s_serial,
    sernr TYPE string,
  END OF ty_s_serial,
  ty_t_serial TYPE STANDARD TABLE OF ty_s_serial WITH EMPTY KEY,
  BEGIN OF ty_s_line,
    matnr     TYPE string,
    t_serials TYPE ty_t_serial,
  END OF ty_s_line,
  ty_t_line TYPE STANDARD TABLE OF ty_s_line WITH EMPTY KEY,
  BEGIN OF ty_s_delivery,
    name    TYPE string,
    t_items TYPE ty_t_line,
  END OF ty_s_delivery.

DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:t>{#T_ITEMS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{MATNR} for {NAME}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Serial numbers: {#T_SERIALS}{SERNR} {/T_SERIALS}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{/T_ITEMS}</w:t></w:r></w:p>` ).

DATA(ls_delivery) = VALUE ty_s_delivery(
  name    = `Example AG`
  t_items = VALUE #( ( matnr = `A-100` t_serials = VALUE #( ( sernr = `S1` ) ( sernr = `S2` ) ) )
                     ( matnr = `B-200` ) ) ).

DATA(lv_xml) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>fill( template = lv_template
                                data     = ls_delivery ) )->get_text( `word/document.xml` ).
```

The two paragraphs between `{#T_ITEMS}` and `{/T_ITEMS}` are written once per item; in the second, the text between `{#T_SERIALS}` and `{/T_SERIALS}` once per serial number:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">A-100 for Example AG</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Serial numbers: </w:t></w:r><w:r><w:t xml:space="preserve">S1 </w:t></w:r><w:r><w:t xml:space="preserve">S2 </w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">B-200 for Example AG</w:t></w:r></w:p><w:p><w:r><w:t xml:space="preserve">Serial numbers: </w:t></w:r></w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

`B-200` has no serial numbers, so its paragraph ends after `Serial numbers: `.

## Conditions

`{?NAME}` ... `{/NAME}` keeps what stands between the markers when the value of `NAME` is not initial, and removes it when it is.
`{!NAME}` ... `{/NAME}` does the opposite.
The markers go either way, and they take the same three shapes as a repeat: text in one paragraph, a table row, or the paragraphs between two paragraphs.

<!-- picture: img/conditions.xml from lv_xml -->
```abap
TYPES:
  BEGIN OF ty_s_letter,
    name TYPE string,
    note TYPE string,
  END OF ty_s_letter.

DATA(lv_template) = zcl_sample_template=>build(
     `<w:p><w:r><w:t>Dear {?NAME}{NAME}{/NAME}{!NAME}customer{/NAME},</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{?NOTE}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>Note: {NOTE}</w:t></w:r></w:p>`
  && `<w:p><w:r><w:t>{/NOTE}</w:t></w:r></w:p>` ).

DATA(lv_xml) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>fill( template = lv_template
                                data     = VALUE ty_s_letter( name = `ACME GmbH` ) ) )->get_text( `word/document.xml` ).
```

`NAME` is set and `NOTE` is initial, so the result keeps `ACME GmbH` and drops the note:

```xml
<?xml version="1.0" encoding="UTF-8" standalone="yes"?><w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body><w:p><w:r><w:t xml:space="preserve">Dear </w:t></w:r><w:r><w:t xml:space="preserve">ACME GmbH</w:t></w:r><w:r><w:t xml:space="preserve">,</w:t></w:r></w:p><w:sectPr><w:pgSz w:w="11906" w:h="16838"/></w:sectPr></w:body></w:document>
```

What is initial is what ABAP calls initial: an empty string, a zero, a table without rows, an object reference that is not bound.
`NAME` may be any component, also a table - `{!T_ITEMS}No items.{/T_ITEMS}` writes the text only when there are none.
Inside a repeat, the name is looked up in the row first, as for a value.
Conditions nest in each other and in repeats.

## Markers that stay

A marker stays in the document as it is written, and `fill_with_log( )->missing( )` lists it, when

- it has no end marker of its name,
- the data has no component of its name, or - for `{#NAME}` - the component is no internal table,
- the two markers stand where none of the shapes fits, for example one in the body and one in a table cell.

Markers of the same name nest: the end that belongs to a start is the first one that closes no other start of that name.
See [Filling a template](./filling#a-name-the-data-has-no-component-for) for `missing( )`.

## Ids that stay unique

Some ids must be unique in a document: those of pictures and other drawings, and the ids and names of bookmarks.
When a repeat copies them, the first copy keeps the id of the template and every further copy gets the next free one.
A bookmark name used before gets `_2`, `_3` and so on behind it, cut to the 40 characters Word takes (`item`, `item_2`).
An id or a bookmark name that occurs only once in the result stays as it is; one the template itself uses twice is made unique as well.
