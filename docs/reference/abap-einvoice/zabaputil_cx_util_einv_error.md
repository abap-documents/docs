# zabaputil_cx_util_einv_error

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `bdced0d` - source: [zabaputil_cx_util_einv_error.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/bdced0d4dd683446516d9efe5c670290f797f2d4/src/zabaputil_cx_util_einv_error.clas.abap)

Inherits from `cx_no_check`.

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) | Takes a text or an exception as the cause, and the previous exception. |
| [`get_text_own`](#get-text-own) | Text of this exception alone, without the chain of previous ones. |
| [`get_text_own_by_x`](#get-text-own-by-x) | Text of any exception alone, without the chain of previous ones. |
| [`get_text_full`](#get-text-full) | Full report of an exception: every message of the chain, attributes, source position. |

### constructor

*Instance method.* Takes a text or an exception as the cause, and the previous exception. Never raises: a val of another kind gives an empty text, the texts of a message table are joined with a semicolon. get_text( ) answers UNKNOWN_ERROR when neither this exception nor its chain has a text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` | optional | a text or a number, an exception (kept as the cause), or a message structure or table such as a BAPIRET2 row or table |
| `!previous TYPE REF TO cx_root` | importing |  | optional |  |

### get_text_own

*Instance method.* Text of this exception alone, without the chain of previous ones. Never raises: empty when the exception was built without val, or from an exception that is also its previous one - get_text( ) renders that one as a part of the chain.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  | the text given as val, or the text of an exception given as val beside another previous; else empty |

### get_text_own_by_x

*Static method.* Text of any exception alone, without the chain of previous ones. Never raises: an exception that is not bound gives an empty text.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE REF TO cx_root` | importing |  |  |  |
| `result` | returning | `string` |  | the text; empty when val is not bound or has no text of its own |

### get_text_full

*Static method.* Full report of an exception: every message of the chain, attributes, source position. The chain is followed for 20 entries, then a line says that it was cut. The context names the system id, the release, the date and the time - no host, client or user. An exception of this class gets its id at the first report and keeps it.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE REF TO cx_root` | importing |  |  |  |
| `result` | returning | `string` |  | a text of several lines in three parts headed --- error ---, --- exception chain --- and --- context --- |

:::

<!-- generated:end -->
