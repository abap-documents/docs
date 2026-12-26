# zabapdoc_cl_adoc_templates

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-textblocks](/abap-textblocks/) at `c705359` - source: [zabapdoc_cl_adoc_templates.clas.abap](https://github.com/abap-documents/abap-textblocks/blob/c70535939f23c1bd128e09764b5142746ce2b8fe/src/zabapdoc_cl_adoc_templates.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`resolve`](#resolve) | Select the approved template valid on the date: the language before EN, then the company before a row without one, then the highest version. |
| [`bind`](#bind) | Replace each {{NAME}} once by the content of the field, literally. |

### resolve

*Static method.* Select the approved template valid on the date: the language before EN, then the company before a row without one, then the highest version. An initial result means no match.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `catalog` | importing | `ty_catalog` |  |  |
| `id` | importing | `string` |  |  |
| `company` | importing | `string` |  |  |
| `language` | importing | `string` |  |  |
| `format` | importing | `string` |  |  |
| `valid_on` | importing | `d` |  |  |
| `result` | returning | `ty_template` |  |  |

### bind

*Static method.* Replace each {{NAME}} once by the content of the field, literally. The names are case-sensitive, blanks before the }} are ignored. Content is initial if error is filled: UNCLOSED for a {{ without }}, MISSING and the name for an unknown or empty name.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `source` | importing | `string` |  |  |
| `fields` | importing | `ty_fields` |  |  |
| `result` | returning | `ty_result` |  |  |

:::

<!-- generated:end -->
