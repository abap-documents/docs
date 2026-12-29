# zabapdoc_cl_adoc_checks

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-business-documents](/abap-business-documents/) at `087f1c5` - source: [zabapdoc_cl_adoc_checks.clas.abap](https://github.com/abap-documents/abap-business-documents/blob/087f1c5c582386f4090457df714a766ee44343cc/src/zabapdoc_cl_adoc_checks.clas.abap)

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
