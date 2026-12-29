# zabapdoc_cl_adoc_pdf_layout

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `c84a938` - source: [zabapdoc_cl_adoc_pdf_layout.clas.abap](https://github.com/abap-documents/abap-pdf/blob/c84a938338d72664c715f0c402f4db3a1c7a5c2c/src/zabapdoc_cl_adoc_pdf_layout.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`grouped`](#grouped) | Render one table per section with an optional, externally computed subtotal row. |
| [`constructor`](#constructor) |  |
| [`set_margins`](#set-margins) | The margins of the pages that follow, in the unit of the document. |
| [`set_font`](#set-font) | The font of the content that follows |
| [`set_color`](#set-color) | The text colour of the content that follows, `RRGGBB` |
| [`set_line_height`](#set-line-height) | The distance of two baselines as a multiple of the font size, 1.25 to begin with |
| [`set_paragraph_spacing`](#set-paragraph-spacing) | Space before and after every paragraph of text( ) and rich_text( ) - a paragraph is what a line feed ends |
| [`set_keep_lines`](#set-keep-lines) | How a paragraph is broken over two pages |
| [`justified_line`](#justified-line) | One line stretched to a width: the blanks between its words are wider. |
| [`text`](#text) | A text, wrapped at the right margin; a line feed in it starts a new line. |
| [`add_space`](#add-space) | Empty space |
| [`rule`](#rule) | A horizontal line from margin to margin |
| [`ensure_space`](#ensure-space) | Make room for a block of this height: a new page when it does not fit above the bottom margin, unless the cursor is at the top already |
| [`page_break`](#page-break) | Continue on a new page |
| [`table`](#table) | A table with a header row and one row per line of an internal table. |
| [`table_text`](#table-text) | The same table from texts: one row per line of rows, one text per column - for cells that are formatted already, or come from somewhere else than the components of a structure |
| [`set_header`](#set-header) | A line in the top margin of every page of this layout, written by finish( ). |
| [`set_footer`](#set-footer) | A line in the bottom margin of every page of this layout, written by finish( ). |
| [`set_header_area`](#set-header-area) | A header of several lines and parts, with an image, in the top margin of every page - or of the first page only. |
| [`set_footer_area`](#set-footer-area) | A footer of several lines and parts, with an image, in the bottom margin, as set_header_area( ) |
| [`finish`](#finish) | Write header and footer onto every page - call it once, after the last content, when the number of pages is known. |
| [`page`](#page) | The page the cursor is on, for drawing at a fixed position; the first call creates the first page |
| [`indent`](#indent) | Move the left margin - a list, a quotation: what follows starts further to the right, until it is moved back |
| [`margin_left`](#margin-left) | The left margin, as set_margins( ) and indent( ) left it |
| [`width`](#width) | The room between the left and the right margin on the page the cursor is on, as set_margins( ) and indent( ) left it |
| [`height`](#height) | The room between the top and the bottom margin on that page |
| [`y`](#y) | The cursor: where the next line starts, from the top of the page |
| [`set_y`](#set-y) | Move the cursor |
| [`set_font_styles`](#set-font-styles) | The fonts of the cuts that markup asks for (&amp;lt;b&amp;gt;, &amp;lt;i&amp;gt;, both); a cut that is not set is the current font - of a standard font its cut |
| [`rich_text`](#rich-text) | A text with markup, wrapped at the right margin like text( ): &amp;lt;b&amp;gt;bold&amp;lt;/b&amp;gt;, &amp;lt;i&amp;gt;italic&amp;lt;/i&amp;gt;, &amp;lt;u&amp;gt;underlined&amp;lt;/u&amp;gt;, &amp;lt;color=CC0000&amp;gt;red&amp;lt;/color&amp;gt;, nested as they are opened; a `&lt;` that opens none of them is a `&lt;` |
| [`wrap_markup`](#wrap-markup) | The lines a text with markup breaks into at a width; every line is a text with markup of its own, for markup_line( ) |
| [`markup_lines`](#markup-lines) | The lines a text with markup has by its line feeds, each a text with markup of its own: a tag that is open where a line ends is open in the next one again |
| [`markup_text`](#markup-text) | The text of a text with markup: without its tags |
| [`markup_line`](#markup-line) | One line of a text with markup on a page, in the current font and size |
| [`wrap`](#wrap) | The lines a text breaks into at a width, in the current font. |

### grouped

*Instance method.* Render one table per section with an optional, externally computed subtotal row.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `columns` | importing | `ty_t_column` |  |  |
| `groups` | importing | `ty_groups` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `pdf` | importing | `REF TO zabapdoc_cl_adoc_pdf` |  | the document; the margins start at 20 mm on every side |

### set_margins

*Instance method.* The margins of the pages that follow, in the unit of the document. A text, or a table with a column without a width, raises an exception when the left and the right one leave no room between them

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `left` | importing | `numeric` |  |  |
| `top` | importing | `numeric` |  |  |
| `right` | importing | `numeric` |  |  |
| `bottom` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_font

*Instance method.* The font of the content that follows

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `font` | importing | `REF TO zabapdoc_if_adoc_pdf_font` |  | from zabapdoc_cl_adoc_pdf=&amp;gt;font or =&amp;gt;font_ttf |
| `size` | importing | `numeric` | `10` | the font size in points |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_color

*Instance method.* The text colour of the content that follows, `RRGGBB`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_line_height

*Instance method.* The distance of two baselines as a multiple of the font size, 1.25 to begin with

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_paragraph_spacing

*Instance method.* Space before and after every paragraph of text( ) and rich_text( ) - a paragraph is what a line feed ends

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `before` | importing | `numeric` | `0` |  |
| `after` | importing | `numeric` | `0` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_keep_lines

*Instance method.* How a paragraph is broken over two pages

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `min` | importing | `i` | `2` | the fewest lines of a paragraph at the bottom of a page and at the top of the next one; 1 for any |
| `together` | importing | `abap_bool` | `abap_false` | a paragraph that fits on a page is not broken |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### justified_line

*Instance method.* One line stretched to a width: the blanks between its words are wider. In the current font, size and colour

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `page` | importing | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  | the baseline |
| `val` | importing | `clike` |  |  |
| `width` | importing | `numeric` |  | the width of the line |
| `markup` | importing | `abap_bool` | `abap_false` | the line has markup |

### text

*Instance method.* A text, wrapped at the right margin; a line feed in it starts a new line. It continues on the next page when this one is full

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `align` | importing | `clike` | `` `L` `` | L, C or R; J for justified - the last line of a paragraph stays at the left |
| `tag` | importing | `clike` | `` `P` `` | in a tagged document: what its paragraphs are in the structure - P, or H1 ... H6 for a heading |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### add_space

*Instance method.* Empty space

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` | `0` | its height; 0 for one line of the current font |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### rule

*Instance method.* A horizontal line from margin to margin

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### ensure_space

*Instance method.* Make room for a block of this height: a new page when it does not fit above the bottom margin, unless the cursor is at the top already

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### page_break

*Instance method.* Continue on a new page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### table

*Instance method.* A table with a header row and one row per line of an internal table. A cell wraps inside its column, a row is cut in two only when it is higher than a page, and the header row is repeated on every page the table reaches. A value is written as a string template writes it - format dates and amounts into text components first. A component that is no single value (a structure, a table, a reference) is an empty cell

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `columns` | importing | `ty_t_column` |  | the columns, from left to right |
| `rows` | importing | `ANY TABLE` |  | an internal table of structures |
| `header_font` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional | the font of the header row and of the sums; the current font without it |
| `options` | importing | `ty_s_table_options` | optional | sums, carry-over, zebra stripes, lines |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### table_text

*Instance method.* The same table from texts: one row per line of rows, one text per column - for cells that are formatted already, or come from somewhere else than the components of a structure

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `columns` | importing | `ty_t_column` |  | the columns, from left to right; name is not used |
| `rows` | importing | `ty_t_text_row` |  | the rows, each with the texts of its cells |
| `header_font` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional | the font of the header row; the current font without it |
| `options` | importing | `ty_s_table_options` | optional | zebra stripes and lines; the sums are table( )'s |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_header

*Instance method.* A line in the top margin of every page of this layout, written by finish( ). `{page}` is the number of the page, `{pages}` their count

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `align` | importing | `clike` | `` `L` `` | L, C or R |
| `size` | importing | `numeric` | `8` | the font size in points |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_footer

*Instance method.* A line in the bottom margin of every page of this layout, written by finish( ). `{page}` is the number of the page, `{pages}` their count

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `align` | importing | `clike` | `` `C` `` | L, C or R |
| `size` | importing | `numeric` | `8` | the font size in points |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_header_area

*Instance method.* A header of several lines and parts, with an image, in the top margin of every page - or of the first page only. It replaces what set_header( ) set

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_area` |  | the texts and the image |
| `first_page` | importing | `abap_bool` | `abap_false` | for the first page, which then has this one instead of the header of the others - an empty one for none |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_footer_area

*Instance method.* A footer of several lines and parts, with an image, in the bottom margin, as set_header_area( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_area` |  |  |
| `first_page` | importing | `abap_bool` | `abap_false` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### finish

*Instance method.* Write header and footer onto every page - call it once, after the last content, when the number of pages is known. The texts are in the font and the colour set last

### page

*Instance method.* The page the cursor is on, for drawing at a fixed position; the first call creates the first page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |

### indent

*Instance method.* Move the left margin - a list, a quotation: what follows starts further to the right, until it is moved back

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  | by how much, in the unit of the document; negative for back |
| `right` | importing | `abap_bool` | `abap_false` | the right margin instead, moved to the left - a list from right to left |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### margin_left

*Instance method.* The left margin, as set_margins( ) and indent( ) left it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### width

*Instance method.* The room between the left and the right margin on the page the cursor is on, as set_margins( ) and indent( ) left it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### height

*Instance method.* The room between the top and the bottom margin on that page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### y

*Instance method.* The cursor: where the next line starts, from the top of the page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### set_y

*Instance method.* Move the cursor

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### set_font_styles

*Instance method.* The fonts of the cuts that markup asks for (&amp;lt;b&amp;gt;, &amp;lt;i&amp;gt;, both); a cut that is not set is the current font - of a standard font its cut

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `bold` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional |  |
| `italic` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional |  |
| `bold_italic` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### rich_text

*Instance method.* A text with markup, wrapped at the right margin like text( ): &amp;lt;b&amp;gt;bold&amp;lt;/b&amp;gt;, &amp;lt;i&amp;gt;italic&amp;lt;/i&amp;gt;, &amp;lt;u&amp;gt;underlined&amp;lt;/u&amp;gt;, &amp;lt;color=CC0000&amp;gt;red&amp;lt;/color&amp;gt;, nested as they are opened; a `&lt;` that opens none of them is a `&lt;`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `align` | importing | `clike` | `` `L` `` | L, C, R or J |
| `tag` | importing | `clike` | `` `P` `` | in a tagged document: P, or H1 ... H6 for a heading |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_layout` |  |  |

### wrap_markup

*Instance method.* The lines a text with markup breaks into at a width; every line is a text with markup of its own, for markup_line( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, without line feeds |
| `width` | importing | `numeric` |  | the width of a line |
| `result` | returning | `string_table` |  |  |

### markup_lines

*Static method.* The lines a text with markup has by its line feeds, each a text with markup of its own: a tag that is open where a line ends is open in the next one again

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `result` | returning | `string_table` |  |  |

### markup_text

*Static method.* The text of a text with markup: without its tags

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### markup_line

*Instance method.* One line of a text with markup on a page, in the current font and size

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `page` | importing | `REF TO zabapdoc_cl_adoc_pdf_page` |  |  |
| `x` | importing | `numeric` |  |  |
| `y` | importing | `numeric` |  | the baseline |
| `val` | importing | `clike` |  |  |
| `align` | importing | `clike` | `` `L` `` | L: x is where it starts, R: where it ends, C: its middle |

### wrap

*Instance method.* The lines a text breaks into at a width, in the current font. A word that is wider than the line is cut

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, without line feeds |
| `width` | importing | `numeric` |  | the width of a line |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
