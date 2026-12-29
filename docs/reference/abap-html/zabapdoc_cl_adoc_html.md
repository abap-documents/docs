# zabapdoc_cl_adoc_html

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-html](/abap-html/) at `f7dd8a4` - source: [zabapdoc_cl_adoc_html.clas.abap](https://github.com/abap-documents/abap-html/blob/f7dd8a46cb51441ecd129fab6e18273b59668f72/src/zabapdoc_cl_adoc_html.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`text_lines`](#text-lines) | Add resolved plain text, one paragraph per line. |
| [`chart`](#chart) | Embed a generated SVG as base64 for browser reports. |
| [`report`](#report) | A self-contained fragment for a report or the HTML body of an email. |
| [`create`](#create) | Start a message. |
| [`heading`](#heading) | Add a heading in the color of the theme. |
| [`paragraph`](#paragraph) | Add a paragraph of plain text, or nothing if enabled is abap_false. |
| [`grid`](#grid) | Add a table with one header row. |
| [`button`](#button) | Add a link that looks like a button. |
| [`image`](#image) | Add an image that the mail carries as an attachment. |
| [`render`](#render) | Return the fragment, or a complete page if full is abap_true. |

### text_lines

*Instance method.* Add resolved plain text, one paragraph per line. A line ends with LF or CRLF.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### chart

*Instance method.* Embed a generated SVG as base64 for browser reports. Use CID images for email. Nothing is added without an alt text, or if base64 holds another character or more than 2,000,000 of them.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `alt` | importing | `string` |  |  |
| `base64` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### report

*Static method.* A self-contained fragment for a report or the HTML body of an email.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `title` | importing | `string` |  |  |
| `introduction` | importing | `string` | optional |  |
| `rows` | importing | `ty_t_rows` | optional |  |
| `footer` | importing | `string` | optional |  |
| `result` | returning | `string` |  |  |

### create

*Static method.* Start a message. The themes are wine and ocean, any other name gives wine.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `theme` | importing | `string` | `` `wine` `` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### heading

*Instance method.* Add a heading in the color of the theme.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### paragraph

*Instance method.* Add a paragraph of plain text, or nothing if enabled is abap_false. A line break in the text stays one.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `enabled` | importing | `abap_bool` | `abap_true` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### grid

*Instance method.* Add a table with one header row. Each entry of cells is one row of plain text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `columns` | importing | `string_table` |  |  |
| `cells` | importing | `ty_cells` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### button

*Instance method.* Add a link that looks like a button. Only an https:// address becomes a link, otherwise the text stands alone.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `href` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### image

*Instance method.* Add an image that the mail carries as an attachment. Pass its Content-ID without cid: and angle brackets. Nothing is added if cid holds anything but letters, digits and the characters - _ . @

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `alt` | importing | `string` |  |  |
| `cid` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### render

*Instance method.* Return the fragment, or a complete page if full is abap_true. Can be called repeatedly.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `full` | importing | `abap_bool` | `abap_false` |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
