# zabapdoc_cl_adoc_archive

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-output](/abap-output/) at `908b602` - source: [zabapdoc_cl_adoc_archive.clas.abap](https://github.com/abap-documents/abap-output/blob/908b60230c4e3133f9897a05b62e6370f40621db/src/zabapdoc_cl_adoc_archive.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`transition`](#transition) | Return the state that follows on an action. |

### transition

*Static method.* Return the state that follows on an action. An empty result rejects the action. States are draft, approved, issued and cancelled, actions are approve, issue and cancel.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `state` | importing | `string` |  |  |
| `action` | importing | `string` |  |  |
| `next` | returning | `string` |  |  |

:::

<!-- generated:end -->
