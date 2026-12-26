# zabapdoc_cl_adoc_html

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-html](/abap-html/) at `4f11bbe` - source: [zabapdoc_cl_adoc_html.clas.abap](https://github.com/abap-documents/abap-html/blob/4f11bbef75eb1bea31e1163774cfc047bb4e33d9/src/zabapdoc_cl_adoc_html.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`text_lines`](#text-lines) | Add resolved plain text or one paragraph per line. |
| [`chart`](#chart) | Embed a generated SVG as base64 for browser reports. |
| [`report`](#report) | A self-contained fragment for a report or the HTML body of an email. |
| [`create`](#create) |  |
| [`heading`](#heading) |  |
| [`paragraph`](#paragraph) |  |
| [`grid`](#grid) |  |
| [`button`](#button) |  |
| [`image`](#image) |  |
| [`render`](#render) |  |

### text_lines

*Instance method.* Add resolved plain text or one paragraph per line.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### chart

*Instance method.* Embed a generated SVG as base64 for browser reports. Use CID images for email.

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

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `theme` | importing | `string` | `` `wine` `` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### heading

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### paragraph

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `enabled` | importing | `abap_bool` | `abap_true` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### grid

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `columns` | importing | `string_table` |  |  |
| `cells` | importing | `ty_cells` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### button

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `href` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### image

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `alt` | importing | `string` |  |  |
| `cid` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_html` |  |  |

### render

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `full` | importing | `abap_bool` | `abap_false` |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
