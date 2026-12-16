# zabaputil_cl_util_label_tmpl

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `2f0e8c6` - source: [zabaputil_cl_util_label_tmpl.clas.abap](https://github.com/abap-documents/abap-label/blob/2f0e8c68ec4340f51ceb81b9cffd75948c1cb84b/src/zabaputil_cl_util_label_tmpl.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`fill`](#fill) | The template filled with values. |
| [`fill_structure`](#fill-structure) | The template filled with the components of a flat structure: a component fills the placeholder of its name, its value as a string template writes it |
| [`names`](#names) | The names of the placeholders of a template, each once, in the order they first occur, in upper case |
| [`replace_placeholders`](#replace-placeholders) | A text with its placeholders filled |

### fill

*Static method.* The template filled with values. Raises for a placeholder without a value, for a brace that opens no placeholder and for data a barcode cannot hold

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabaputil_cl_util_label` | importing |  |  |  |
| `t_value` | importing | `ty_t_value` |  | the values by name |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### fill_structure

*Static method.* The template filled with the components of a flat structure: a component fills the placeholder of its name, its value as a string template writes it

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabaputil_cl_util_label` | importing |  |  |  |
| `!data TYPE any` | importing |  |  |  |
| `result` | returning | `REF TO zabaputil_cl_util_label` |  |  |

### names

*Static method.* The names of the placeholders of a template, each once, in the order they first occur, in upper case

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!template TYPE REF TO zabaputil_cl_util_label` | importing |  |  |  |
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
