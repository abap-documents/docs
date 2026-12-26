# zabapdoc_cl_adoc_output

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-output](/abap-output/) at `26b98e0` - source: [zabapdoc_cl_adoc_output.clas.abap](https://github.com/abap-documents/abap-output/blob/26b98e0216b51abfe77db85b56e0478f6eae1db9/src/zabapdoc_cl_adoc_output.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`mail_batch`](#mail-batch) | Queue one mail per recipient. |
| [`restore`](#restore) | Load a snapshot of the history into an empty queue. |
| [`confirm`](#confirm) | Record the receipt of an accepted job, which is then delivered. |
| [`enqueue`](#enqueue) | Queue one request. |
| [`dispatch`](#dispatch) | Hand every queued job to the destination, on request also the failed ones, up to three attempts per job. |
| [`history`](#history) | Return all jobs with state, attempts and message. |

### mail_batch

*Instance method.* Queue one mail per recipient. The ID and the destination come from the recipient. If one recipient is refused, none is queued.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `request` | importing | `ty_request` |  |  |
| `recipients` | importing | `ty_recipients` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### restore

*Instance method.* Load a snapshot of the history into an empty queue. An inconsistent snapshot is refused as a whole.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `snapshot` | importing | `ty_jobs` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### confirm

*Instance method.* Record the receipt of an accepted job, which is then delivered.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `string` |  |  |
| `receipt` | importing | `string` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### enqueue

*Instance method.* Queue one request. A request that is incomplete, too large or already known by its ID is refused. A mail has one address; whether a destination exists and is allowed is for the caller to check.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `request` | importing | `ty_request` |  |  |
| `accepted` | returning | `abap_bool` |  |  |

### dispatch

*Instance method.* Hand every queued job to the destination, on request also the failed ones, up to three attempts per job.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `retry_failed` | importing | `abap_bool` | `abap_false` |  |

### history

*Instance method.* Return all jobs with state, attempts and message. The result includes the attachments.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_jobs` |  |  |

:::

<!-- generated:end -->
