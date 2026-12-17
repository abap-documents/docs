# zabaputil_cl_util_pdf_html

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5a9dc00` - source: [zabaputil_cl_util_pdf_html.clas.abap](https://github.com/abap-documents/abap-pdf/blob/5a9dc00534174ccafc2680fd6cda1fb28292e3dc/src/zabaputil_cl_util_pdf_html.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`render`](#render) | The PDF file of an HTML text |
| [`flow`](#flow) | Flow an HTML text into a layout, where its cursor is; the margins are the layout's, and its font is the one given here afterwards |
| [`html_text`](#html-text) | A text as text of HTML: its ampersands and angle brackets as entities - for a value that is put into HTML and must not be read as a tag |
| [`plain_text`](#plain-text) | What an HTML text says, without its tags: the text of every block on a line of its own - for a place that shows text only, a list, a preview |

### render

*Static method.* The PDF file of an HTML text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the HTML |
| `format` | importing | `clike` | `` `A4` `` | A3, A4, A5, LETTER or LEGAL, or a size in mm as `80x62` |
| `orientation` | importing | `clike` | `` `P` `` | P portrait, L landscape |
| `margin` | importing | `numeric` | `20` | the margin on every side, in mm |
| `size` | importing | `numeric` | `10` | the font size of the text in points; the headings are larger by their level |
| `font` | importing | `xstring` | optional | the bytes of a TrueType or OpenType file for everything; Helvetica without it - Western European characters only |
| `title` | importing | `clike` | optional | the title of the document; the title element of the HTML without it |
| `language` | importing | `clike` | optional | its language, `en` or `de-DE` |
| `pdfua` | importing | `abap_bool` | `abap_false` | a tagged PDF that is PDF/UA-1 - needs a font, a title and a language |
| `result` | returning | `xstring` |  |  |

### flow

*Static method.* Flow an HTML text into a layout, where its cursor is; the margins are the layout's, and its font is the one given here afterwards

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `pdf` | importing | `REF TO zabaputil_cl_util_pdf` |  | the document of the layout |
| `layout` | importing | `REF TO zabaputil_cl_util_pdf_layout` |  | the layout |
| `val` | importing | `clike` |  | the HTML |
| `font` | importing | `REF TO zabaputil_if_util_pdf_font` |  | the font of the text; its bold and italic cuts are the layout's (set_font_styles), or those of a standard font |
| `size` | importing | `numeric` | `10` | the font size of the text in points |
| `color` | importing | `clike` | `` `000000` `` | the colour of the text, RRGGBB |
| `align` | importing | `clike` | `` `L` `` | L, C, R or J, where the HTML says nothing |
| `rtl` | importing | `abap_bool` | `abap_false` | from right to left where the HTML says nothing: the tables are mirrored, the text ends at the right |

### html_text

*Static method.* A text as text of HTML: its ampersands and angle brackets as entities - for a value that is put into HTML and must not be read as a tag

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### plain_text

*Static method.* What an HTML text says, without its tags: the text of every block on a line of its own - for a place that shows text only, a list, a preview

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
