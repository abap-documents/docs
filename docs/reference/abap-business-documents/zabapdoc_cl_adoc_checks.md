# zabapdoc_cl_adoc_checks

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `f192cd3` - source: [zabapdoc_cl_adoc_checks.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/f192cd3cf3716e15380e0751ab135a549de5f340/src/zabapdoc_cl_adoc_checks.clas.abap)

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
