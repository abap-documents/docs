# zabapdoc_cl_adoc_checks

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `e193a54` - source: [zabapdoc_cl_adoc_checks.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/e193a54891c73791f62e4762e05d0add972de5e9/src/zabapdoc_cl_adoc_checks.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`compare`](#compare) | Compare the values of documents with a reference: E is a blocking mismatch, W an unknown byte count. |

### compare

*Static method.* Compare the values of documents with a reference: E is a blocking mismatch, W an unknown byte count.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `reference` | importing | `ty_record` |  |  |
| `documents` | importing | `ty_records` |  |  |
| `max_bytes` | importing | `i` | `10485760` |  |
| `issues` | returning | `ty_issues` |  |  |

:::

<!-- generated:end -->
