# A form is a class

After reading this page you can write the class of a form: its definition holds the data, its implementation the layout, and you know what the text of a form is made of.

## The shortest form class

The definition declares the data, the implementation returns the layout:

```abap
CLASS zcl_order_confirmation DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_data.

    TYPES:
      BEGIN OF ty_s_address,
        name   TYPE string,
        street TYPE string,
        city   TYPE string,
      END OF ty_s_address.

    DATA vbeln   TYPE string.
    DATA address TYPE ty_s_address.

ENDCLASS.

CLASS zcl_order_confirmation IMPLEMENTATION.

  METHOD zabapdoc_if_adoc_pdf_data~get.

    result = `<form version="1"><TITLE>Order confirmation</TITLE><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>20</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM><T_ELEMENT>` &&
             `<item><TYPE>RECT</TYPE><NAME>Address window</NAME><FIXED>X</FIXED>` &&
             `<X>20</X><Y>45</Y><W>85</W><H>40</H><COLOR>BBBBBB</COLOR></item>` &&
             `<item><TYPE>TEXT</TYPE><NAME>Address</NAME><FIXED>X</FIXED><X>24</X><Y>50</Y><W>77</W>` &&
             `<TEXT>{ADDRESS-NAME}&#10;{ADDRESS-STREET}&#10;{ADDRESS-CITY}</TEXT></item>` &&
             `<item><TYPE>TEXT</TYPE><NAME>Sender</NAME><FIXED>X</FIXED><EVERY_PAGE>X</EVERY_PAGE>` &&
             `<X>120</X><Y>20</Y><W>70</W><TEXT>Example AG</TEXT><FONT>Helvetica-Bold</FONT>` &&
             `<SIZE>12</SIZE><COLOR>003366</COLOR><ALIGN>R</ALIGN></item>` &&
             `<item><TYPE>SPACE</TYPE><H>75</H></item>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Order confirmation {VBELN}</TEXT>` &&
             `<FONT>Helvetica-Bold</FONT><SIZE>14</SIZE></item>` &&
             `<item><TYPE>SPACE</TYPE><H>3</H></item>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Thank you for your order. We confirm it as follows.</TEXT></item>` &&
             `</T_ELEMENT></form>`.

  ENDMETHOD.

ENDCLASS.
```

- The class implements [`zabapdoc_if_adoc_pdf_data`](/reference/abap-pdf/zabapdoc_if_adoc_pdf_data).
- Its **public attributes** are what the form can print: a text names them in braces, `{VBELN}`, and a component of a structure with a hyphen, `{ADDRESS-CITY}`. What the class keeps private, its constants and its static attributes are not part of the form.
- The interface has one method, **`get( )`**. It returns the form as text.

Fill the attributes and print:

<!-- picture: img/order-confirmation.png from lv_pdf crop dpi 72 -->
```abap
DATA(lo_form) = NEW zcl_order_confirmation( ).
lo_form->vbeln = `4500012345`.
lo_form->address = VALUE #( name   = `ACME GmbH`
                            street = `Sample Street 1`
                            city   = `12345 Sample City` ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_form ).
```

![The top of the page: the sender at the top right, the address in a gray frame, below it the headline and a line of text](./img/order-confirmation.png)

A form is a repository object like any other, with its transports and versions; it needs no table. The class needs a constructor without mandatory parameters, so that an editor can create it for a preview (`data_sample( )`, below).

## The text of a form

The text is XML that [`zabapdoc_cl_adoc_pdf_form=>stringify( )`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_form) writes and `zabapdoc_cl_adoc_pdf_form=>parse( )` reads. It is the structure `ty_s_form` of `zabapdoc_cl_adoc_pdf_form`, one tag per component:

```abap
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-title = `Note`.
ls_form-t_element = VALUE #( ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text
                               text = |Dear \{NAME\},\nthank you & goodbye| ) ).

DATA(lv_text) = zabapdoc_cl_adoc_pdf_form=>stringify( ls_form ).
```

`lv_text` is one line (broken here to be read):

```xml
<form version="1"><TITLE>Note</TITLE><FORMAT>A4</FORMAT><ORIENTATION>P</ORIENTATION>
<MARGIN_LEFT>20.00</MARGIN_LEFT><MARGIN_TOP>20.00</MARGIN_TOP>
<MARGIN_RIGHT>20.00</MARGIN_RIGHT><MARGIN_BOTTOM>20.00</MARGIN_BOTTOM>
<T_ELEMENT><item><TYPE>TEXT</TYPE><TEXT>Dear {NAME},&#10;thank you &amp; goodbye</TEXT></item></T_ELEMENT></form>
```

- The tag is the name of the component in upper case; a row of a table is an `<item>`.
- What is initial is left out - most of a form.
- A flag is `X`, a length is written with two decimals, bytes (an image, a font) are base64.
- `<`, `>` and `&` are `&lt;`, `&gt;` and `&amp;`; a line break is `&#10;`, so the whole text fits into ABAP literals.

`parse( )` reads the text back. A component the text does not name is **initial** - also the margins, which `new_form( )` sets to 20 mm: a text without `<MARGIN_LEFT>` has no left margin. A tag that `ty_s_form` does not have is read past without a word, so a misspelled tag changes nothing - check a form by printing it. An empty text is the form of `new_form( )`: A4, portrait, 20 mm margins. A text that is no form raises `zabapdoc_cx_adoc_pdf_error`.

The text is read and written with string handling of the library's own, not with the identity transformation, so a form designed on one system or runtime reads the same on another.

## The form

The components of `ty_s_form` that every form uses; all lengths are millimeters from the top left corner of the page, a font size is in points.

| Component | Holds |
| --- | --- |
| `TITLE` | The title of the document, a property of the file |
| `FORMAT` | `A3`, `A4`, `A5`, `LETTER`, `LEGAL`, or width x height in mm as `80x62`; `A4` when empty |
| `ORIENTATION` | `P` portrait, `L` landscape |
| `MARGIN_LEFT`, `MARGIN_TOP`, `MARGIN_RIGHT`, `MARGIN_BOTTOM` | The margins |
| `HEADER`, `FOOTER`, `HEADER_AREA`, `FOOTER_AREA`, `FIRST_PAGE`, `HEADER_FIRST`, `FOOTER_FIRST` | See [Headers, footers and page numbers](./headers-footers) |
| `ABSOLUTE` | Every element at its x, y, w, h instead of in the flow (below) |
| `SPACE_BEFORE`, `SPACE_AFTER`, `KEEP_LINES` | Paragraphs in the flow - see [Texts](./texts) |
| `T_ELEMENT` | The elements |
| `T_TRANSLATION`, `LANGUAGE` | See [Printing](./printing) |
| `NAME`, `DATA_CLASS` | What an editor calls the form, and its class - not printed |

`FALLBACK_FONT`, `BACKGROUND`, `BACKGROUND_FIRST`, `PDFA`, `PDFUA` and `RTL` are on the pages about fonts, PDF/A and the other languages.

## The elements

An element is a row of `T_ELEMENT`. Its `TYPE` is one of the constants `cs_type` of `zabapdoc_cl_adoc_pdf_form`:

| `TYPE` | What it is |
| --- | --- |
| `TEXT` | A text, wrapped at the margins (flow) or at its width (fixed) |
| `TABLE` | A table with one row per row of a table of the data - see [Tables](./tables) |
| `LINE` | A rule from margin to margin (flow), or a line from x, y to x + w, y + h (fixed) |
| `RECT` | A rectangle, always at its position |
| `IMAGE` | A PNG, JPEG or SVG picture - see [Images and fonts](./images-fonts) |
| `BARCODE` | A barcode of its text - see [Barcodes](./barcodes). Left out when the text is empty |
| `SPACE` | Empty space of the height h (flow) |
| `PAGE_BREAK` | The flow goes on on a new page |
| `REPEAT` | The elements whose `BLOCK` is its name, once per row of a table of the data. A block holds no `REPEAT` of its own |
| `HTML` | A text in simple HTML: headings, paragraphs, lists, tables, bold and italic |

The components of an element that most of them use:

| Component | Holds |
| --- | --- |
| `NAME` | What an editor calls the element - not printed |
| `FIXED` | At x, y instead of in the flow |
| `EVERY_PAGE` | A fixed element on every page instead of only the first; `PAGES` = `FIRST`, `FOLLOWING` or `LAST` for some of them |
| `X`, `Y`, `W`, `H` | Position and size |
| `TEXT` | The text, with placeholders in braces |
| `FONT`, `SIZE`, `COLOR` | A standard font (`Helvetica` when empty), the size in points (10 when 0), the color as `RRGGBB` (black when empty); `SIZE` is the line width in points of a line or a rectangle |
| `ALIGN` | `L`, `C`, `R`, or `J` for justified |
| `FILL` | The color a rectangle is filled with |
| `SOURCE` | The component of the data: the rows of a table, the bytes of an image |
| `T_COLUMN`, `OPTIONS` | The columns and options of a table |
| `CONDITION` | Printed only when this component of the data is filled - a table when it has rows; `!NAME` only when it is empty. `NAME=A` when the component has the value `A`, `!NAME=A` when it has another one |
| `HIDDEN` | Never printed - an element an editor takes out for a while |
| `MARKUP` | The text has markup: `<b>`, `<i>`, `<u>`, `<color=RRGGBB>` |

What `ANGLE`, `OPACITY`, `RADIUS`, `DASH`, `LEADING`, `BOOKMARK`, `SYMBOLOGY` and `ALT` do is said in the comments of `ty_s_element` in the [reference](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_form).

Without data - printed with `render( )` without `data`, as an editor's preview does - a condition is not asked: every element is printed, and the placeholders show as they are written.

## Flow, fixed and absolute

In the default layout, the **flow**, the elements follow each other down the page - texts, tables, spaces, rules, images - and go on on the next page when one is full. An element with `FIXED` stands at its x, y on the first page, or with `EVERY_PAGE` on every page; it is drawn over the flow and does not move it. The address window above is a fixed rectangle and a fixed text; the `SPACE` of 75 mm moves the flow below it.

An **absolute** form (`ABSOLUTE` = `X`) has no flow: every element stands at its x, y, w, h, as on a canvas. A table is as high as its rows make it and goes on on the next page, and what stands below it on the canvas follows where it ends. `zabapdoc_cl_adoc_pdf_form=>to_absolute( )` turns a flow form into an absolute one with the places the flow gives its elements.

## What the class offers a form

`zabapdoc_cl_adoc_pdf_form=>fields( )` lists what a form can name in an instance of the class - what an editor offers:

```abap
DATA(lo_form) = NEW zcl_order_confirmation( ).
DATA(lt_field) = zabapdoc_cl_adoc_pdf_form=>fields( lo_form ).
```

Each row has a `path` and a `kind` (the constants `cs_field_kind` of the class): `VALUE` for a value a text can name (`VBELN`, `ADDRESS-CITY` - a structure is a level of the path, down to three levels), `TABLE` for an internal table, and `COLUMN` for a component of its rows, with the table in `parent`.

`zabapdoc_cl_adoc_pdf_form=>form_of( )` returns the form of an instance - what `get( )` returns, parsed, with the class in `data_class`:

```abap
DATA(lo_form) = NEW zcl_order_confirmation( ).
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>form_of( lo_form ).
```

## Checking a form against its data

`zabapdoc_cl_adoc_pdf_form=>check( )` lists what a form names that the data does not have: a placeholder, the source of a table or an image, a column of a table, a condition, a block no `REPEAT` element has the name of, a `REPEAT` element inside a block - and a placeholder with a format the library does not know. A name the data does not have is no error at print time: it is printed as it is written, `{VBELM}`. So check a form before it goes live:

```abap
DATA(lo_form) = NEW zcl_order_confirmation( ).
DATA(lt_unknown) = zabapdoc_cl_adoc_pdf_form=>check(
                     val  = zabapdoc_cl_adoc_pdf_form=>form_of( lo_form )
                     data = lo_form ).
LOOP AT lt_unknown INTO DATA(ls_unknown).
  " ls_unknown-name: what the form names, ls_unknown-part: where -
  " TEXT, SOURCE, COLUMN, HEADER, FOOTER, CONDITION, BLOCK;
  " ls_unknown-element: the row of T_ELEMENT, ls_unknown-label: its name
ENDLOOP.
```

`{page}` and `{pages}` in the header, the footer and a text on every page are no data and not reported; in any other text they are.

## A preview with sample values

`zabapdoc_cl_adoc_pdf_form=>data_sample( )` creates an instance of a class by its name and fills what it leaves initial: a text gets its name, a number a number, a table three rows. It refuses a class that does not implement `zabapdoc_if_adoc_pdf_data` - checked before anything is created - and one that cannot be created without parameters:

```abap
DATA(li_sample) = zabapdoc_cl_adoc_pdf_form=>data_sample( `ZCL_ORDER_CONFIRMATION` ).
DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( li_sample ).
```
