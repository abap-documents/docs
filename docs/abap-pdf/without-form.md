# Without a form

After this page you can write a PDF in code, without a form: a document of pages, text and shapes drawn at fixed positions, and text and tables that flow over as many pages as they need.

A form is data that [`zabaputil_cl_util_pdf_form`](/reference/abap-pdf/zabaputil_cl_util_pdf_form) prints with the classes on this page. Call them yourself when a document is made by a program rather than designed - a list of any length, a report, a page whose content is worked out at runtime.

| Class | Does |
| --- | --- |
| [`zabaputil_cl_util_pdf`](/reference/abap-pdf/zabaputil_cl_util_pdf) | The document: its pages, fonts and images, its properties, the file |
| [`zabaputil_cl_util_pdf_page`](/reference/abap-pdf/zabaputil_cl_util_pdf_page) | One page: draws at the position it is given. Nothing flows, nothing breaks |
| [`zabaputil_cl_util_pdf_layout`](/reference/abap-pdf/zabaputil_cl_util_pdf_layout) | The flow: paragraphs wrapped at the margins, tables continued on the next page, header and footer |

## The shortest document

```abap
DATA(lo_pdf) = zabaputil_cl_util_pdf=>create( unit = `mm` ).
DATA(lo_page) = lo_pdf->add_page( ).
lo_page->set_font( font = lo_pdf->font( `Helvetica-Bold` )
                   size = 16 ).
lo_page->text( x   = 20
               y   = 30
               val = `Hello` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

`render( )` returns the file as an `xstring`; [Printing](./printing) shows what to do with it.

## The document

`zabaputil_cl_util_pdf=>create( )` makes an empty document:

| Parameter | |
| --- | --- |
| `unit` | The unit of every coordinate and length: `pt` (the default), `mm`, `cm` or `in`. A font size is always in points |
| `format` | The size of a new page: `A3`, `A4` (the default), `A5`, `LETTER`, `LEGAL`, or width x height in millimeters, `80x62` |
| `orientation` | `P` portrait (the default), `L` landscape |
| `compress` | Deflate the content of the file; on by default |

| Method | Does |
| --- | --- |
| `add_page( )` | A new page at the end, of the size of the document - or of its own `format`, `orientation`, or `width` and `height` in the unit of the document |
| `page( val )`, `page_count( )` | A page by its number (from 1), the number of pages |
| `font( name )` | A standard font: `Helvetica`, `Times-Roman`, `Courier` and their cuts - see [Images and fonts](./images-fonts) |
| `font_ttf( content )` | A TrueType or OpenType font, embedded - a file of your own or the [built-in font](./images-fonts#the-built-in-font) |
| `image( content )` | A PNG or JPEG file, to be placed on pages as often as needed; the file holds it once |
| `set_info( title author subject keywords creator )` | The document properties a viewer shows |
| `add_bookmark( title page y level )` | An entry of the outline a viewer shows beside the pages |
| `render( )` | The file. A document without a page gets an empty one |

## The page

Coordinates are measured from the **top left corner** of the page, `y` downwards, in the unit of the document. A text is placed by its **baseline**. A color is `RRGGBB` in hex, with or without `#`.

| Method | Draws or sets |
| --- | --- |
| `set_font( font size )` | The font and size of the texts that follow |
| `set_text_color( )`, `set_fill_color( )`, `set_draw_color( )` | The color of texts, of fillings, of lines and outlines |
| `set_line_width( )`, `set_dash( dash gap )` | The width of lines in points; a dash pattern, solid again without parameters |
| `text( x y val align )` | One line of text, not wrapped; `align` `L`, `C` or `R` says whether it starts, is centered or ends at `x` |
| `text_width( val )` | The width of a text in the current font |
| `text_rotated( x y val angle align )` | One line turned counter-clockwise around its start |
| `line( x1 y1 x2 y2 )` | A straight line |
| `rect( x y w h style )`, `rounded_rect( )` | A rectangle: `style` `D` outline, `F` filled, `DF` both |
| `ellipse( x y rx ry style )` | An ellipse around `x`, `y`; a circle with one radius |
| `move_to( )`, `line_to( )`, `curve_to( )`, `close_path( )`, `draw_path( style )` | A free path of lines and Bézier curves |
| `image( image x y w h )` | An image of `image( )` of the document; with one of `w` and `h` the other follows |
| `link( x y w h url )` | An area that opens a web address; it draws nothing |
| `link_page( )` | An area that leads to a page of the document |
| `save( )`, `restore( )`, `rotate( )`, `clip_rect( )`, `set_alpha( )` | Rotation, clipping and transparency, until `restore( )` |

Barcodes are drawn on a page by [`zabaputil_cl_util_pdf_barcode`](./barcodes#drawing-a-barcode-yourself), SVG pictures by [`zabaputil_cl_util_pdf_svg`](./images-fonts#svg).

## The layout

`NEW zabaputil_cl_util_pdf_layout( lo_pdf )` flows content down the pages of a document. It keeps a cursor - the `y` of the next line - and adds a page when the content reaches the bottom margin. The margins start at 20 mm on every side.

<!-- picture: img/without-form.png from lv_pdf dpi 60 -->
```abap
TYPES: BEGIN OF ty_s_item,
         pos   TYPE i,
         text  TYPE string,
         price TYPE p LENGTH 10 DECIMALS 2,
       END OF ty_s_item.
DATA lt_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY.
lt_item = VALUE #( ( pos = 10 text = `Pump, stainless steel` price = '1200.00' )
                   ( pos = 20 text = `Valve` price = '85.50' )
                   ( pos = 30 text = `Hose, 5 m` price = '19.90' ) ).

DATA(lo_pdf) = zabaputil_cl_util_pdf=>create( unit = `mm` ).
lo_pdf->set_info( title = `Price list` ).
DATA(lo_layout) = NEW zabaputil_cl_util_pdf_layout( lo_pdf ).
lo_layout->set_margins( left = 20 top = 35 right = 20 bottom = 20 ).
lo_layout->set_font( font = lo_pdf->font( `Helvetica` )
                     size = 10 ).
lo_layout->set_footer( `Page {page} of {pages}` ).

" at a fixed position: a bar in the top margin of the first page
DATA(lo_page) = lo_layout->page( ).
lo_page->set_fill_color( `1F5FA8` ).
lo_page->rect( x = 20 y = 15 w = 170 h = 12 style = `F` ).
lo_page->set_font( font = lo_pdf->font( `Helvetica-Bold` )
                   size = 16 ).
lo_page->set_text_color( `FFFFFF` ).
lo_page->text( x = 24 y = 24 val = `ACME GmbH - Price list 2027` ).

" in the flow: a paragraph, some space, a table with a total
lo_layout->rich_text( `All prices in euro, <b>without VAT</b>. Valid from January 1, 2027.` ).
lo_layout->add_space( 5 ).
lo_layout->table( columns = VALUE #( ( name = `POS` title = `Pos` width = 15 )
                                     ( name = `TEXT` title = `Item` )
                                     ( name = `PRICE` title = `Price` width = 30 align = `R` ) )
                  rows    = lt_item
                  options = VALUE #( t_sum = VALUE #( ( `PRICE` ) )
                                     zebra = `F2F2F2` ) ).
lo_layout->finish( ).
DATA(lv_pdf) = lo_pdf->render( ).
```

![An A4 page: a blue bar with the white title "ACME GmbH - Price list 2027", a paragraph with "without VAT" in bold, a table of three items with a striped row and a total, and "Page 1 of 1" at the bottom](./img/without-form.png)

| Method | Does |
| --- | --- |
| `set_margins( left top right bottom )` | The margins of the pages that follow |
| `set_font( font size )`, `set_color( )`, `set_line_height( )` | Font, color and line distance of what follows; the line distance is 1.25 times the font size to begin with |
| `text( val align )` | A paragraph wrapped at the right margin, on the next page when this one is full; a line feed starts a new line. `align` `L`, `C`, `R` or `J` (justified) |
| `rich_text( val align )` | The same with markup: `<b>`, `<i>`, `<u>`, `<color=CC0000>` - see [Texts](./texts) |
| `add_space( val )`, `rule( )`, `page_break( )` | Space, a line from margin to margin, a new page |
| `table( columns rows options )` | A table of an internal table of structures; the header row is repeated on every page - see [Tables](./tables) |
| `table_text( columns rows options )` | The same of texts that are formatted already |
| `set_header( )`, `set_footer( )`, `set_header_area( )`, `set_footer_area( )` | Header and footer; `{page}` and `{pages}` are the page numbers - see [Headers, footers and page numbers](./headers-footers) |
| `finish( )` | Writes header and footer onto every page - call it once, after the last content, when the number of pages is known |
| `page( )` | The page the cursor is on, to draw at a fixed position |
| `y( )`, `set_y( )`, `ensure_space( val )` | The cursor; a new page when a block of that height does not fit |
| `indent( val )` | Moves the left margin, for a list or a quotation |

## Page and layout together

What the layout writes and what you draw on its pages are the same page objects. `page( )` of the layout is where the cursor is; `y( )` is the cursor in the unit of the document. To draw beside the flow, take both and move the cursor on with `set_y( )` - the layout does not know what you drew.

A form element at a fixed position is drawn that way, too: the form is a layer on top of these classes, not a renderer of its own. `zabaputil_cl_util_pdf_form=>build( )` returns the document of a form, and you can go on with it - add a page, attach a file, set a password - before you call `render( )`.
