# zabapdoc_cl_adoc_output

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-output](/abap-output/) at `15b6fe0` - source: [zabapdoc_cl_adoc_output.clas.abap](https://github.com/abap-documents/abap-output/blob/15b6fe0edfad870b6554c29d6e5d271f55190985/src/zabapdoc_cl_adoc_output.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`mail_batch`](#mail-batch) |  |
| [`restore`](#restore) |  |
| [`confirm`](#confirm) |  |
| [`enqueue`](#enqueue) |  |
| [`dispatch`](#dispatch) |  |
| [`history`](#history) |  |

### mail_batch

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `request` | importing | `ty_request` |  |  |
| `recipients` | importing | `ty_recipients` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### restore

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `snapshot` | importing | `ty_jobs` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### confirm

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `string` |  |  |
| `receipt` | importing | `string` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### enqueue

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `request` | importing | `ty_request` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### dispatch

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `retry_failed` | importing | `abap_bool` | `abap_false` |  |

### history

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_jobs` |  |  |

:::

<!-- generated:end -->
