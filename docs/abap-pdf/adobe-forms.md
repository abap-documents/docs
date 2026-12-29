# The start from an Adobe form

After this page you can turn the layout of an Adobe form into a form of abap-pdf, print it without Adobe Document Services, and read what the conversion could not take over.

[`zabapdoc_cl_adoc_pdf_xdp`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_xdp) reads the layout of an Adobe form - the XDP file of transaction SFP and of the Forms Service by Adobe - as text and returns an absolute form: every element at the place the template gives it. **It is a start for a form, not a second renderer**: nothing of Adobe Document Services is called, scripts are not run, and what the conversion leaves out it says.

## A template converted and printed

<!-- picture: img/adobe-form.png from lv_pdf crop dpi 60 -->
```abap
" a template as the form builder of transaction SFP writes it, cut down to this example
DATA(lv_xdp) =
     `<?xml version="1.0" encoding="UTF-8"?>`
  && `<xdp:xdp xmlns:xdp="http://ns.adobe.com/xdp/">`
  && `<template xmlns="http://www.xfa.org/schema/xfa-template/3.3/">`
  && `<subform name="form1" layout="tb" locale="en_US">`
  && `<pageSet><pageArea name="Page1" id="Page1">`
  && `<contentArea x="20mm" y="20mm" w="170mm" h="257mm"/>`
  && `<medium stock="a4" short="210mm" long="297mm"/>`
  && `</pageArea></pageSet>`
  && `<subform name="Body" layout="tb" w="170mm">`
  && `<draw name="Title" w="170mm" h="12mm"><value><text>Delivery note</text></value>`
  && `<font typeface="Arial" size="16pt" weight="bold"/></draw>`
  && `<field name="NAME" w="120mm" h="8mm"><ui><textEdit/></ui>`
  && `<caption reserve="30mm"><value><text>Customer</text></value></caption>`
  && `<bind match="dataRef" ref="$.HEAD.NAME1"/></field>`
  && `<field name="ERDAT" w="120mm" h="8mm"><ui><dateTimeEdit/></ui>`
  && `<caption reserve="30mm"><value><text>Date</text></value></caption>`
  && `<bind match="dataRef" ref="$.HEAD.ERDAT"/></field>`
  && `<subform name="Items" layout="table" columnWidths="30mm 100mm 40mm">`
  && `<subform name="Head" layout="row">`
  && `<draw name="H1" h="7mm"><value><text>Pos</text></value><border><edge/></border></draw>`
  && `<draw name="H2" h="7mm"><value><text>Item</text></value><border><edge/></border></draw>`
  && `<draw name="H3" h="7mm"><value><text>Quantity</text></value><border><edge/></border></draw>`
  && `</subform>`
  && `<subform name="DATA" layout="row"><occur min="0" max="-1"/>`
  && `<bind match="dataRef" ref="$.T_ITEMS.DATA[*]"/>`
  && `<field name="POSNR" h="7mm"><ui><textEdit/></ui><border><edge/></border>`
  && `<bind match="dataRef" ref="$.POSNR"/></field>`
  && `<field name="ARKTX" h="7mm"><ui><textEdit/></ui><border><edge/></border>`
  && `<bind match="dataRef" ref="$.ARKTX"/></field>`
  && `<field name="LFIMG" h="7mm"><ui><textEdit/></ui><border><edge/></border><para hAlign="right"/>`
  && `<bind match="dataRef" ref="$.LFIMG"/></field>`
  && `</subform></subform>`
  && `<field name="Total" w="80mm" h="8mm"><ui><textEdit/></ui><bind match="none"/>`
  && `<event activity="initialize">`
  && `<script contentType="application/x-javascript">this.rawValue = 42;</script></event></field>`
  && `</subform></subform></template></xdp:xdp>`.

DATA(ls_result) = zabapdoc_cl_adoc_pdf_xdp=>convert( lv_xdp ).

" what the template binds, and what was not taken over
DATA(lt_field) = ls_result-t_field.
DATA(lt_note) = ls_result-t_note.

" printed with data of the same shape
TYPES: BEGIN OF ty_s_head,
         name1 TYPE string,
         erdat TYPE d,
       END OF ty_s_head.
TYPES: BEGIN OF ty_s_item,
         posnr TYPE string,
         arktx TYPE string,
         lfimg TYPE string,
       END OF ty_s_item.
TYPES: BEGIN OF ty_s_delivery,
         head    TYPE ty_s_head,
         t_items TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY,
       END OF ty_s_delivery.
DATA(ls_delivery) = VALUE ty_s_delivery(
  head    = VALUE #( name1 = `Example AG` erdat = `20270115` )
  t_items = VALUE #( ( posnr = `10` arktx = `Pump` lfimg = `2` )
                     ( posnr = `20` arktx = `Valve` lfimg = `10` ) ) ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( val  = ls_result-form
                                               data = ls_delivery ).
```

![A delivery note converted from the template: the bold title "Delivery note", the captions Customer and Date with Example AG and the date, and a table of two items with the columns Pos, Item and Quantity](./img/adobe-form.png)

The bindings became placeholders - `{HEAD-NAME1}`, `{HEAD-ERDAT:date}` - and the repeating row a table with the source `T_ITEMS`, so the form prints a structure of that shape. The date is printed in the date format of the user. Arial became Helvetica.

| Component of the result | Holds |
| --- | --- |
| `form` | The form - absolute, see [A form is a class](./form-class) for what to do with it next |
| `t_field` | What the template binds, as `fields( )` of a data class would list it: here `HEAD-NAME1` and `HEAD-ERDAT` (values), `T_ITEMS` (a table) with its columns `POSNR`, `ARKTX`, `LFIMG` |
| `t_note` | What the template has and the form has not, a line each - here `Total: its script is not taken over` |
| `t_type` | With the interface of the form: the type of every top component the form uses |

`to_form( )` returns the form alone. `convert( )` takes two more files that abapGit writes beside the layout - the context (`.sfpf.xml`) as `context`, the interface (`.sfpi.xml`) as `interface` - and then fills `t_type` with the types the interface gives, which [`zabapdoc_cl_adoc_pdf_source`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_source) uses when it writes the class of the form. `convert( )` raises `zabapdoc_cx_adoc_pdf_error` when the text has no template.

## What is taken over

| Template | Form |
| --- | --- |
| The size of the page (`medium`), the content area | The format - a size in millimeters such as `80x62` when it is no standard one - and the margins |
| What stands on a master page | Elements on every page; `pagePosition` `first`, `rest`, `last` as `pages` `FIRST`, `FOLLOWING`, `LAST` |
| Subforms positioned, flowing from the top down or across, rows, tables | Laid out **once**, with the sizes the template gives |
| `draw` and `field`: texts, formatted texts, captions | Texts; a formatted text as [markup](./texts#markup), with the fields it embeds as placeholders |
| A binding (`$.HEAD.CITY`, `$record.HEAD.CITY`) | A placeholder `{HEAD-CITY}`; a field without a binding is its name |
| A date, a time, a number field | `:date`, `:time`, `:number` - with decimals (`:number:2`) when the template says how many - in the format of the user |
| A row or subform that repeats (`occur max="-1"`, `[*]`) | A `TABLE` - columns from its fields, titles from the row above, widths from `columnWidths` - or a `REPEAT` block |
| Rectangles, lines, borders, fillings | `RECT` and `LINE` elements; dashed and dotted strokes as `dash` |
| PNG, JPEG and SVG images embedded in base64, image fields | `IMAGE` elements - see [Images and fonts](./images-fonts) |
| Barcodes: Code 128, EAN-13, QR, Data Matrix | `BARCODE` elements; another symbology becomes a Code 128, with a note |
| A check box, a radio button | A rectangle and an `X` with a condition: the bound component is filled, or has the value the template gives the box (`STATUS=A`) |
| A list box or drop-down list with texts of its own | A placeholder with the format `choice`, which prints the text for the key |
| `breakBefore` / `breakAfter` to a page; a child that crosses the end of the content area | A `PAGE_BREAK` |
| A rotation, `presence="hidden"` | `angle`, `hidden` |
| Helvetica, Arial, Myriad, Verdana, Calibri - Times New Roman, Georgia, Cambria - Courier New, monospaced fonts | Helvetica - Times - Courier; a font the conversion does not know Helvetica, with a note |

**A box is not the height of an element.** In a form a text with a height grows and pushes what stands below, so only an object the template lets grow gets a height; a fixed box keeps its place and has none.

## Scripts

Scripts (FormCalc, JavaScript) are never run. Two patterns are recognized:

- an object or subform that hides itself when a value is empty becomes the `condition` of the element;
- a page number on a master page (`xfa.layout.page( )`, `pageCount( )`) becomes `{page}` and `{pages}`.

Every other script is a note in `t_note`, naming the object that has it. Look at those objects in the converted form: what the script did is now yours to do - in the data you print, or in a `condition`.

## What is not taken over

Each said once in `t_note`:

- scripts other than the two patterns;
- master pages chosen by a script or a break, content areas that differ (the form has the margins of the first);
- fragments of other files (`usehref`), linked images, images of another type;
- arcs, signature fields;
- a repetition inside a repetition - it is there once;
- the characters of an icon font - `convert( symbols = abap_true )` keeps them for a form whose `fallback_font` is that font.

Buttons are left out without a note - they are for a screen.

## How it was checked

The unit tests hold templates written after what the form builder writes. Outside them the library converted published templates - SAP's samples of the Forms Service by Adobe, a form of the abapGit test repositories and a table over several pages - and compared the result rendered by poppler with the print of Adobe Document Services in that documentation: the same places, without the symbols of the icon font. None of those templates is in the library. Look at every converted form before you use it, and print it with your data.

## Move a production form in stages

Start with a frozen set of fictional inputs. Save a reference PDF and the input values for an empty order, one item, a full page, a page plus one row and a long order. Include long names, non-ASCII text, zero values and a missing optional address. Record page size, fonts, language and printer settings.

### Adobe Forms

1. Export the XDP and keep a copy of the interface and context. Run the conversion above and retain the notes for that exact layout.
2. For each binding, compare its source field, format and repetition scope with the target data structure. Check renamed context nodes and nested items individually.
3. Move script calculations into the data provider. Map visibility and breaks explicitly. Verify each affected field with a case where it appears and one where it disappears.
4. Check font coverage, measured widths and every following page against the original. Rebuild flowing tables with the [table API](./tables) when fixed positions would overlap.

### Smart Forms

Rebuild the form from its interface and windows. There is no direct Smart Forms importer. Preserve the existing data selection in a separate adapter so both renderers can use the same test data.

| Source | Target | Verification |
| --- | --- | --- |
| Main window | [Flowing text and tables](./tables) | Last row before a break and first row after it |
| Secondary windows | [Headers and footers](./headers-footers) | First, following and final pages |
| Text modules and styles | [Paragraphs and fonts](./texts) | Line breaks, language and currency formatting |
| Conditions and program lines | Typed data provider and explicit conditions | Empty, zero and negative values |
| Graphics and barcodes | [Images](./images-fonts) and [codes](./barcodes) | Size in millimeters and decoded value |
| Output configuration | Calling application | Destination, number of copies and archive path |

### Switch over

Compare page count, extracted text, totals and barcode contents before comparing rasterized pages at the same resolution. Review every material difference with the form owner. During a pilot keep the old renderer selectable and send only one output to the recipient. Revert the selection if totals, page breaks, scans or routing differ from the approved result.
