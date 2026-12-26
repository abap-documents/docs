# zabapdoc_cl_adoc_brand

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `f192cd3` - source: [zabapdoc_cl_adoc_brand.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/f192cd3cf3716e15380e0751ab135a549de5f340/src/zabapdoc_cl_adoc_brand.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`valid_color`](#valid-color) | A color is # and six hexadecimal digits. |
| [`valid`](#valid) | Check name, colors, font, type size (8 to 24), margin (5 to 40) and logo size (250000 bytes) of a profile. |
| [`theme`](#theme) | The profile Classic, Modern, Industrial, Minimal or Corporate. |

### valid_color

*Static method.* A color is # and six hexadecimal digits.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `color` | importing | `string` |  |  |
| `ok` | returning | `abap_bool` |  |  |

### valid

*Static method.* Check name, colors, font, type size (8 to 24), margin (5 to 40) and logo size (250000 bytes) of a profile.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `profile` | importing | `ty_profile` |  |  |
| `ok` | returning | `abap_bool` |  |  |

### theme

*Static method.* The profile Classic, Modern, Industrial, Minimal or Corporate. Any other name returns an initial profile.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `string` |  |  |
| `profile` | returning | `ty_profile` |  |  |

:::

<!-- generated:end -->
