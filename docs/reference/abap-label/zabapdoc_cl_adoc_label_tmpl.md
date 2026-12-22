# zabapdoc_cl_adoc_label_tmpl

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `d714137` - source: [zabapdoc_cl_adoc_label_tmpl.clas.abap](https://github.com/abap-documents/abap-label/blob/d714137f1e27e22dac378ecf352c50c429d4284b/src/zabapdoc_cl_adoc_label_tmpl.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`fill`](#fill) | The template filled with values. |
| [`fill_structure`](#fill-structure) | The template filled with the components of a flat structure: a component fills the placeholder of its name, its value as a string template writes it |
| [`names`](#names) | The names of the placeholders of a template, each once, in the order they first occur, in upper case |
| [`replace_placeholders`](#replace-placeholders) | A text with its placeholders filled |

### fill

*Static method.* The template filled with values. Raises for a placeholder without a value, for a brace that opens or closes no placeholder and for data a barcode cannot hold

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabapdoc_cl_adoc_label` | importing |  |  |  |
| `t_value` | importing | `ty_t_value` |  | the values by name |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### fill_structure

*Static method.* The template filled with the components of a flat structure: a component fills the placeholder of its name, its value as a string template writes it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabapdoc_cl_adoc_label` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `REF TO zabapdoc_cl_adoc_label` |  |  |

### names

*Static method.* The names of the placeholders of a template, each once, in the order they first occur, in upper case

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabapdoc_cl_adoc_label` | importing |  |  |  |
| `result` | returning | `string_table` |  |  |

### replace_placeholders

*Static method.* A text with its placeholders filled

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the text |
| `t_value` | importing | `ty_t_value` |  | the values by name |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
