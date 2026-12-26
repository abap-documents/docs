# zabapdoc_cl_adoc_textblocks

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-textblocks](/abap-textblocks/) at `a31a0de` - source: [zabapdoc_cl_adoc_textblocks.clas.abap](https://github.com/abap-documents/abap-textblocks/blob/a31a0de0d792ff0b8afef10b25dd9d2537fd3c93/src/zabapdoc_cl_adoc_textblocks.clas.abap)

Reusable paragraphs. Templates are trusted, replacement values are data.

## Methods

| Method | |
| --- | --- |
| [`expand_collection`](#expand-collection) | Resolve include rows with format IN. |
| [`resolve`](#resolve) | Return the highest approved revision valid on the date, in the language or else in the fallback. |
| [`create`](#create) | Start an empty text. |
| [`from_itf`](#from-itf) | Read paragraphs in the ITF dialect of the README, for example the result of template. |
| [`add`](#add) | Add a paragraph with the style P, H1, B, I, U or LI. |
| [`include_block`](#include-block) | Snapshot the template paragraphs. |
| [`set`](#set) | Bind a value to a placeholder, without the ampersands and in any case. |
| [`template`](#template) | Export the template without its runtime values for storage or reuse. |
| [`to_text`](#to-text) | Return plain text, one line per paragraph. |
| [`to_html`](#to-html) | Return an HTML fragment with encoded text. |
| [`document_lines`](#document-lines) | Return the paragraphs for a document writer that reads b, i and u tags. |
| [`placeholders`](#placeholders) | List the names of the placeholders in upper case, sorted and without duplicates. |
| [`add_if`](#add-if) | Add a paragraph if enabled is abap_true. |

### expand_collection

*Static method.* Resolve include rows with format IN. Nested content inherits the requested locale. Content is initial if error is filled.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `blocks` | importing | `ty_collection` |  |  |
| `root` | importing | `string` |  |  |
| `language` | importing | `string` |  |  |
| `on_date` | importing | `d` |  |  |
| `fallback` | importing | `string` | `` `EN` `` |  |
| `result` | returning | `ty_expansion` |  |  |

### resolve

*Static method.* Return the highest approved revision valid on the date, in the language or else in the fallback. An initial result means that there is none.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `versions` | importing | `ty_versions` |  |  |
| `language` | importing | `string` |  |  |
| `on_date` | importing | `d` |  |  |
| `fallback` | importing | `string` | `` `EN` `` |  |
| `result` | returning | `ty_version` |  |  |

### create

*Static method.* Start an empty text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### from_itf

*Static method.* Read paragraphs in the ITF dialect of the README, for example the result of template. A command or an unknown paragraph style raises zabapdoc_cx_adoc_textblocks.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `lines` | importing | `ty_lines` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### add

*Instance method.* Add a paragraph with the style P, H1, B, I, U or LI. Another style raises zabapdoc_cx_adoc_textblocks.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  |  |
| `style` | importing | `string` | `` `P` `` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### include_block

*Instance method.* Snapshot the template paragraphs. Substitutions belong to the parent.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `block` | importing | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### set

*Instance method.* Bind a value to a placeholder, without the ampersands and in any case. The last value wins.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `string` |  |  |
| `value` | importing | `string` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### template

*Instance method.* Export the template without its runtime values for storage or reuse.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_lines` |  |  |

### to_text

*Instance method.* Return plain text, one line per paragraph. List items start with a dash. A placeholder without a value raises zabapdoc_cx_adoc_textblocks, here and in the other outputs.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### to_html

*Instance method.* Return an HTML fragment with encoded text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### document_lines

*Instance method.* Return the paragraphs for a document writer that reads b, i and u tags. A text with both angle brackets raises zabapdoc_cx_adoc_textblocks.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_lines` |  |  |

### placeholders

*Instance method.* List the names of the placeholders in upper case, sorted and without duplicates.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### add_if

*Instance method.* Add a paragraph if enabled is abap_true.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `enabled` | importing | `abap_bool` |  |  |
| `text` | importing | `string` |  |  |
| `style` | importing | `string` | `` `P` `` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

:::

<!-- generated:end -->
