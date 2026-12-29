# zabapdoc_cl_adoc_pdf_page

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `c84a938` - source: [zabapdoc_cl_adoc_pdf_page.clas.abap](https://github.com/abap-documents/abap-pdf/blob/c84a938338d72664c715f0c402f4db3a1c7a5c2c/src/zabapdoc_cl_adoc_pdf_page.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) | A page is created by zabapdoc_cl_adoc_pdf=&amp;gt;add_page |
| [`width`](#width) | The width of the page, in the unit of the document |
| [`height`](#height) | The height of the page, in the unit of the document |
| [`set_font`](#set-font) | The font and size of the texts that follow |
| [`set_text_color`](#set-text-color) | The colour of the texts that follow |
| [`set_fill_color`](#set-fill-color) | The colour shapes are filled with |
| [`set_draw_color`](#set-draw-color) | The colour of lines and outlines |
| [`set_line_width`](#set-line-width) | The width of lines and outlines, in points |
| [`set_dash`](#set-dash) | A dash pattern for lines and outlines, in points; without a parameter the lines are solid again |
| [`text`](#text) | One line of text. |
| [`text_width`](#text-width) | The width of a text in the current font, in the unit of the document |
| [`line`](#line) | A straight line |
| [`rect`](#rect) | A rectangle |
| [`ellipse`](#ellipse) | An ellipse; a circle when both radii are the same |
| [`image`](#image) | An image. |
| [`link`](#link) | An area that opens a web address when it is clicked. |
| [`link_page`](#link-page) | An area that leads to a page of the document when it is clicked - a table of contents. |
| [`gotos`](#gotos) | The links to pages of the document |
| [`raw`](#raw) | Operators of the PDF content stream, added as they are - for what this class has no method for |
| [`save`](#save) | Keep the graphics state - colours, font, line width, rotation, clipping, transparency - to come back to it with restore( ) |
| [`restore`](#restore) | Back to the graphics state of the last save( ) |
| [`rotate`](#rotate) | Everything that follows is turned around a point - until restore( ) |
| [`clip_rect`](#clip-rect) | Everything that follows is drawn inside this rectangle only - until restore( ) |
| [`set_alpha`](#set-alpha) | How opaque what follows is: 1 opaque, 0 invisible - until restore( ) or the next call |
| [`rounded_rect`](#rounded-rect) | A rectangle with rounded corners |
| [`move_to`](#move-to) | A free path: move_to( ) starts it (or a part of it), line_to( ) and curve_to( ) go on, close_path( ) goes back to the start of the part, draw_path( ) draws all of it |
| [`line_to`](#line-to) | A straight line from the end of the path so far to x, y |
| [`curve_to`](#curve-to) | A Bezier curve to x3, y3 with the control points x1, y1 and x2, y2 |
| [`close_path`](#close-path) | A straight line back to where the path was started |
| [`draw_path`](#draw-path) |  |
| [`text_rotated`](#text-rotated) | One line of text, turned around its start - a watermark, a label along an edge |
| [`field_text`](#field-text) | A text field of a fillable form, in Helvetica |
| [`field_checkbox`](#field-checkbox) | A check box of a fillable form, a square of the side w |
| [`fields`](#fields) | The fields of the form on this page |
| [`place`](#place) | A page of another PDF file, from zabapdoc_cl_adoc_pdf=&gt;import_page, in the box x, y, w, h - stretched to it |
| [`background`](#background) | A page of another PDF file under everything on this page - a letterhead: at the top left corner, in its own size |
| [`set_structure`](#set-structure) | The page belongs to a tagged document (zabapdoc_cl_adoc_pdf=&amp;gt;set_pdfua): from now on what is drawn between tag_begin( ) and tag_end( ) is content of the structure, everything else an artifact - a line, a frame, a page number, nothing a screen reader reads out |
| [`tag_begin`](#tag-begin) | What is drawn from now on, until tag_end( ), is content of an element of the structure - on a page that is not tagged this does nothing. |
| [`tag_end`](#tag-end) | The end of the content tag_begin( ) started |
| [`annotation_elements`](#annotation-elements) | The elements of the structure the link annotations belong to, a row per row of annotations( ) - empty on a page that is not tagged |
| [`alphas`](#alphas) | The transparencies the page uses, by the names of their graphics states - `GS500 0.5 0.5` - for the resources of the document |
| [`content`](#content) | The content stream written so far |
| [`annotations`](#annotations) | The link annotations, one dictionary per row |
| [`width_pt`](#width-pt) | The width of the page in points |
| [`height_pt`](#height-pt) | The height of the page in points |

### constructor

*Instance method.* A page is created by zabapdoc_cl_adoc_pdf=&amp;gt;add_page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | importing | `numeric` |  | the width of the page in points |
| `height` | importing | `numeric` |  | the height of the page in points |
| `scale` | importing | `numeric` |  | points per unit of the document |

### width

*Instance method.* The width of the page, in the unit of the document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### height

*Instance method.* The height of the page, in the unit of the document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### set_font

*Instance method.* The font and size of the texts that follow

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `font` | importing | `REF TO zabapdoc_if_adoc_pdf_font` |  | from zabapdoc_cl_adoc_pdf=&amp;gt;font or =&amp;gt;font_ttf |
| `size` | importing | `numeric` | `12` | the font size in points |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_text_color

*Instance method.* The colour of the texts that follow

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_fill_color

*Instance method.* The colour shapes are filled with

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_draw_color

*Instance method.* The colour of lines and outlines

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_line_width

*Instance method.* The width of lines and outlines, in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_dash

*Instance method.* A dash pattern for lines and outlines, in points; without a parameter the lines are solid again

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `dash` | importing | `numeric` | `0` | the length of a dash |
| `gap` | importing | `numeric` | `0` | the length of a gap; 0 for as long as the dash |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### text

*Instance method.* One line of text. Nothing is wrapped. Hebrew and Arabic are drawn from right to left, Arabic letters in the forms they take beside their neighbours (zabapdoc_cl_adoc_pdf_bidi)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  | where the text starts (align L), is centred (C) or ends (R) |
| `y` | importing | `numeric` |  | the baseline of the text |
| `val` | importing | `clike` |  | the text |
| `align` | importing | `clike` | `` `L` `` | L, C or R |
| `bidi` | importing | `abap_bool` | `abap_true` | abap_false: the text is in the order it is drawn in already, and is written as it is |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### text_width

*Instance method.* The width of a text in the current font, in the unit of the document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `f` |  |  |

### line

*Instance method.* A straight line

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x1` | importing | `numeric` |  |  |
| `y1` | importing | `numeric` |  |  |
| `x2` | importing | `numeric` |  |  |
| `y2` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### rect

*Instance method.* A rectangle

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  | the left edge |
| `y` | importing | `numeric` |  | the top edge |
| `w` | importing | `numeric` |  | the width |
| `h` | importing | `numeric` |  | the height |
| `style` | importing | `clike` | `` `D` `` | D outline, F filled, DF both |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### ellipse

*Instance method.* An ellipse; a circle when both radii are the same

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  | the centre |
| `y` | importing | `numeric` |  | the centre |
| `rx` | importing | `numeric` |  | the horizontal radius |
| `ry` | importing | `numeric` | `0` | the vertical radius; 0 for the same as rx |
| `style` | importing | `clike` | `` `D` `` | D outline, F filled, DF both |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### image

*Instance method.* An image. With one of w and h the other follows from the proportions of the image, with none of them a pixel is one point

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `image` | importing | `REF TO zabapdoc_cl_adoc_pdf_image` |  | from zabapdoc_cl_adoc_pdf=&amp;gt;image |
| `x` | importing | `numeric` |  | the left edge |
| `y` | importing | `numeric` |  | the top edge |
| `w` | importing | `numeric` | `0` | the width, 0 to derive it |
| `h` | importing | `numeric` | `0` | the height, 0 to derive it |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### link

*Instance method.* An area that opens a web address when it is clicked. It draws nothing - put it over a text or an image

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  | the left edge |
| `y` | importing | `numeric` |  | the top edge |
| `w` | importing | `numeric` |  | the width |
| `h` | importing | `numeric` |  | the height |
| `url` | importing | `clike` |  | the address, 7-bit ASCII (percent-encode the rest) |
| `alt` | importing | `clike` | optional | on a tagged page: what the link leads to, for a reader that cannot see it; the address without |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### link_page

*Instance method.* An area that leads to a page of the document when it is clicked - a table of contents. It draws nothing

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `w` | importing | `numeric` |  |  |
| `h` | importing | `numeric` |  |  |
| `page` | importing | `i` |  | the number of the page, from 1 |
| `target_y` | importing | `numeric` | `0` | the place on that page, from its top |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### gotos

*Instance method.* The links to pages of the document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_goto` |  |  |

### raw

*Instance method.* Operators of the PDF content stream, added as they are - for what this class has no method for

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### save

*Instance method.* Keep the graphics state - colours, font, line width, rotation, clipping, transparency - to come back to it with restore( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### restore

*Instance method.* Back to the graphics state of the last save( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### rotate

*Instance method.* Everything that follows is turned around a point - until restore( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `angle` | importing | `numeric` |  | in degrees, counter-clockwise |
| `x` | importing | `numeric` |  | the point it turns around |
| `y` | importing | `numeric` |  | the point it turns around |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### clip_rect

*Instance method.* Everything that follows is drawn inside this rectangle only - until restore( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `w` | importing | `numeric` |  |  |
| `h` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_alpha

*Instance method.* How opaque what follows is: 1 opaque, 0 invisible - until restore( ) or the next call

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `fill` | importing | `numeric` |  | of fillings and texts |
| `stroke` | importing | `numeric` | `-1` | of lines and outlines; -1 for the same as fill |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### rounded_rect

*Instance method.* A rectangle with rounded corners

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `w` | importing | `numeric` |  |  |
| `h` | importing | `numeric` |  |  |
| `r` | importing | `numeric` |  | the radius of the corners |
| `style` | importing | `clike` | `` `D` `` | D outline, F filled, DF both |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### move_to

*Instance method.* A free path: move_to( ) starts it (or a part of it), line_to( ) and curve_to( ) go on, close_path( ) goes back to the start of the part, draw_path( ) draws all of it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### line_to

*Instance method.* A straight line from the end of the path so far to x, y

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### curve_to

*Instance method.* A Bezier curve to x3, y3 with the control points x1, y1 and x2, y2

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x1` | importing | `numeric` |  |  |
| `y1` | importing | `numeric` |  |  |
| `x2` | importing | `numeric` |  |  |
| `y2` | importing | `numeric` |  |  |
| `x3` | importing | `numeric` |  |  |
| `y3` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### close_path

*Instance method.* A straight line back to where the path was started

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### draw_path

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `style` | importing | `clike` | `` `D` `` | D outline, F filled, DF both |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### text_rotated

*Instance method.* One line of text, turned around its start - a watermark, a label along an edge

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `x` | importing | `numeric` |  | where the text starts |
| `y` | importing | `numeric` |  | the baseline |
| `val` | importing | `clike` |  |  |
| `angle` | importing | `numeric` |  | in degrees, counter-clockwise |
| `align` | importing | `clike` | `` `L` `` | L, C or R: the text starts, is centred or ends at x, y |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### field_text

*Instance method.* A text field of a fillable form, in Helvetica

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  | the name of the field, unique in the document |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `w` | importing | `numeric` |  |  |
| `h` | importing | `numeric` |  |  |
| `value` | importing | `clike` | optional | what it holds to begin with |
| `size` | importing | `numeric` | `10` | the font size in points |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### field_checkbox

*Instance method.* A check box of a fillable form, a square of the side w

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  |  |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  |  |
| `w` | importing | `numeric` |  |  |
| `checked` | importing | `abap_bool` | `abap_false` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### fields

*Instance method.* The fields of the form on this page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_field` |  |  |

### place

*Instance method.* A page of another PDF file, from zabapdoc_cl_adoc_pdf=&gt;import_page, in the box x, y, w, h - stretched to it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `page` | importing | `REF TO zabapdoc_cl_adoc_pdf_reader` |  |  |
| `x` | importing | `numeric` | `0` |  |
| `y` | importing | `numeric` | `0` |  |
| `w` | importing | `numeric` | `0` | 0 for its own width, or what its height makes of it |
| `h` | importing | `numeric` | `0` | 0 for its own height, or what its width makes of it |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### background

*Instance method.* A page of another PDF file under everything on this page - a letterhead: at the top left corner, in its own size

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `page` | importing | `REF TO zabapdoc_cl_adoc_pdf_reader` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### set_structure

*Instance method.* The page belongs to a tagged document (zabapdoc_cl_adoc_pdf=&amp;gt;set_pdfua): from now on what is drawn between tag_begin( ) and tag_end( ) is content of the structure, everything else an artifact - a line, a frame, a page number, nothing a screen reader reads out

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO zabapdoc_cl_adoc_pdf_struct` |  |  |

### tag_begin

*Instance method.* What is drawn from now on, until tag_end( ), is content of an element of the structure - on a page that is not tagged this does nothing. Inside another tag_begin( ) it adds nothing: the content is the outer one's

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `tag` | importing | `clike` | optional | a new element of this type below the open one: P, H1, Figure, ... |
| `id` | importing | `i` | `0` | or an element there is (zabapdoc_cl_adoc_pdf_struct=&amp;gt;add) - a paragraph that goes on on this page, the cell of a table; without tag and id the open element |
| `alt` | importing | `clike` | optional | of a new element: what it shows - a Figure needs it |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### tag_end

*Instance method.* The end of the content tag_begin( ) started

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### annotation_elements

*Instance method.* The elements of the structure the link annotations belong to, a row per row of annotations( ) - empty on a page that is not tagged

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_element` |  |  |

### alphas

*Instance method.* The transparencies the page uses, by the names of their graphics states - `GS500 0.5 0.5` - for the resources of the document

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### content

*Instance method.* The content stream written so far

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### annotations

*Instance method.* The link annotations, one dictionary per row

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### width_pt

*Instance method.* The width of the page in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### height_pt

*Instance method.* The height of the page in points

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

:::

<!-- generated:end -->
