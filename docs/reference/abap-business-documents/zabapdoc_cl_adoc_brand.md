# zabapdoc_cl_adoc_brand

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `e193a54` - source: [zabapdoc_cl_adoc_brand.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/e193a54891c73791f62e4762e05d0add972de5e9/src/zabapdoc_cl_adoc_brand.clas.abap)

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
