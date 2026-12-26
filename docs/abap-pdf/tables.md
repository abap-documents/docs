# Tables

After reading this page you can print an internal table as a table over as many pages as it needs - with column titles, widths and alignment, sums, subtotals and carry-over rows.

## A table over two pages

A `TABLE` element prints one row per row of a table of the data. `SOURCE` names the table, every row of `T_COLUMN` a component of its rows:

```abap
CLASS zcl_stock_list DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_data.

    TYPES:
      BEGIN OF ty_s_stock,
        werks TYPE string,
        matnr TYPE string,
        maktx TYPE string,
        menge TYPE i,
        value TYPE p LENGTH 15 DECIMALS 2,
      END OF ty_s_stock.
    TYPES ty_t_stock TYPE STANDARD TABLE OF ty_s_stock WITH DEFAULT KEY.

    DATA t_stock TYPE ty_t_stock.

ENDCLASS.

CLASS zcl_stock_list IMPLEMENTATION.

  METHOD zabapdoc_if_adoc_pdf_data~get.

    result = `<form version="1"><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>20</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM>` &&
             `<FOOTER>Page {page} of {pages}</FOOTER><T_ELEMENT>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Stock by plant</TEXT>` &&
             `<FONT>Helvetica-Bold</FONT><SIZE>14</SIZE></item>` &&
             `<item><TYPE>SPACE</TYPE><H>4</H></item>` &&
             `<item><TYPE>TABLE</TYPE><SOURCE>T_STOCK</SOURCE><SIZE>9</SIZE><T_COLUMN>` &&
             `<item><NAME>WERKS</NAME><TITLE>Plant</TITLE><WIDTH>18</WIDTH></item>` &&
             `<item><NAME>MATNR</NAME><TITLE>Material</TITLE><WIDTH>25</WIDTH></item>` &&
             `<item><NAME>MAKTX</NAME><TITLE>Description</TITLE></item>` &&
             `<item><NAME>MENGE</NAME><TITLE>Quantity</TITLE><WIDTH>22</WIDTH><ALIGN>R</ALIGN></item>` &&
             `<item><NAME>VALUE</NAME><TITLE>Value EUR</TITLE><WIDTH>28</WIDTH><ALIGN>R</ALIGN></item>` &&
             `</T_COLUMN><OPTIONS><T_SUM><item>MENGE</item><item>VALUE</item></T_SUM>` &&
             `<GROUP>WERKS</GROUP><CARRY>X</CARRY><ZEBRA>F2F2F2</ZEBRA><BORDER>ROWS</BORDER>` &&
             `</OPTIONS></item></T_ELEMENT></form>`.

  ENDMETHOD.

ENDCLASS.
```

<!-- picture: img/stock-list.png from lv_pdf pages 1-2 dpi 50 -->
```abap
DATA(lo_form) = NEW zcl_stock_list( ).
DO 46 TIMES.
  INSERT VALUE #( werks = COND #( WHEN sy-index <= 30 THEN `1000` ELSE `2000` )
                  matnr = |M-{ sy-index WIDTH = 3 ALIGN = RIGHT PAD = `0` }|
                  maktx = COND #( WHEN sy-index MOD 7 = 0
                                  THEN `Spare part with a long description that wraps in its cell`
                                  ELSE `Spare part` )
                  menge = sy-index MOD 9 + 1
                  value = ( sy-index MOD 9 + 1 ) * '12.50' ) INTO TABLE lo_form->t_stock.
ENDDO.

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_form ).
```

![Two pages side by side. Page 1: the headline, the header row on gray, rows with every second one shaded, a row whose description wraps onto two lines, the subtotal of plant 1000, and at the bottom a row "Carried forward" with the sums so far. Page 2: the header row again, a row "Brought forward" with the same sums, the rest of plant 2000, its subtotal and the total](./img/stock-list.png)

## Columns

| Component of `T_COLUMN` | Holds |
| --- | --- |
| `NAME` | The component of the row |
| `TITLE` | The text of the header row |
| `WIDTH` | The width in mm; 0 for an equal share of what the other columns leave between the margins |
| `ALIGN` | `L`, `C` or `R` |
| `SYMBOLOGY`, `HEIGHT` | A barcode of the value in every row - see [Barcodes](./barcodes) |

The table goes from margin to margin. `FONT`, `SIZE` and `COLOR` of the element are those of the cells; the header row and the rows of sums are in the bold cut of the font.

A value is written as a string template writes it - a date as `20261015`, a packed number with all its decimals. The [formats of a placeholder](./texts#formats) do not apply in a table: format dates and amounts into text components of the rows before you print.

A cell wraps inside its column, and its row is as high as its highest cell. A component that is a structure, a table or a reference is an empty cell.

## The header row

A table has a header row when at least one column has a title. It is filled gray (`E8E8E8`, or `HEADER_FILL` of the options) and printed again at the top of every page the table reaches.

## Page breaks

A table goes on on the next page when the next row does not fit above the bottom margin. A row stays in one piece: it starts the next page whole, below the header row. Only a row higher than a whole page is cut between two of its lines.

A `PAGE_BREAK` element before the table starts it on a new page.

## Sums, subtotals and carry-over

The options of a table are in `OPTIONS` - in the text of the form a tag of its own, as in the example. All of them are off when empty.

| Component of `OPTIONS` | Holds |
| --- | --- |
| `T_SUM` | The components that are added up: a total row at the end |
| `TOTAL_TEXT` | The text of the total row; `Total` when empty |
| `GROUP` | A component: a subtotal row whenever its value changes |
| `SUBTOTAL_TEXT` | The text of a subtotal row; `Subtotal` when empty |
| `CARRY` | `X`: the sums so far at the bottom of a page and at the top of the next one |
| `CARRY_TEXT`, `BROUGHT_TEXT` | Their texts; `Carried forward` and `Brought forward` when empty |
| `ZEBRA` | The fill color of every second row, `RRGGBB` |
| `BORDER` | `GRID` or empty: the lines of every cell; `ROWS`: a line below every row; `NONE`: no lines |
| `BORDER_COLOR` | The color of the lines; `999999` when empty |
| `HEADER_FILL` | The fill color of the header row; `E8E8E8` when empty |

- A sum is added up in a field of the type of the values, so it is written as they are. Only numbers are added up - integers, packed numbers, floats; a component of another type in `T_SUM` stays empty in the sum rows.
- The text of a sum row stands in the first column - unless the first column is summed itself.
- A subtotal comes whenever the value of `GROUP` changes from one row to the next. The rows are not sorted: sort them by the group before you print. It needs `T_SUM`.
- With `CARRY`, every page the table leaves ends with the carried-forward row and the next starts with the brought-forward row below the header row. Room for that row is kept below every data row, so it always fits. It needs `T_SUM`.
- The texts of the sums can be translated like the other texts of a form - see [Printing](./printing#one-form-in-several-languages).

## Without data, and when it is empty

Printed without data, as a preview, a table shows three rows that name their columns, `{MATNR}`. A table whose source has no rows prints only its header row; to leave it out, give it the condition of its own source, `<CONDITION>T_STOCK</CONDITION>` - it is printed only when the table has rows.

## In an absolute form

In an [absolute form](./form-class#flow-fixed-and-absolute) a table starts at its `Y`, between `X` and `X` + `W` (without `W`: up to the right margin). It is as high as its rows make it and goes on on the next page; what stands below it on the canvas follows where it ends, at the same distance.
