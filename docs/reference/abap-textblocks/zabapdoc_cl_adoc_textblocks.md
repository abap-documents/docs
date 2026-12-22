# zabapdoc_cl_adoc_textblocks

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-textblocks](/abap-textblocks/) at `43a30f3` - source: [zabapdoc_cl_adoc_textblocks.clas.abap](https://github.com/abap-documents/abap-textblocks/blob/43a30f3342732d7ffa3daca19a400de9453dea1a/src/zabapdoc_cl_adoc_textblocks.clas.abap)

Reusable paragraphs. Templates are trusted, replacement values are data.

## Methods

| Method | |
| --- | --- |
| [`create`](#create) |  |
| [`from_itf`](#from-itf) |  |
| [`add`](#add) |  |
| [`include_block`](#include-block) | Snapshot the template paragraphs. |
| [`set`](#set) |  |
| [`template`](#template) | Export the template without its runtime values for storage or reuse. |
| [`to_text`](#to-text) |  |
| [`to_html`](#to-html) |  |
| [`document_lines`](#document-lines) |  |
| [`placeholders`](#placeholders) |  |
| [`add_if`](#add-if) |  |

### create

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### from_itf

*Static method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `lines` | importing | `ty_lines` |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

### add

*Instance method.*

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

*Instance method.*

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

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### to_html

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### document_lines

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_lines` |  |  |

### placeholders

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

### add_if

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `enabled` | importing | `abap_bool` |  |  |
| `text` | importing | `string` |  |  |
| `style` | importing | `string` | `` `P` `` |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_textblocks` |  |  |

:::

<!-- generated:end -->
