# zabapdoc_cl_adoc_pdf_writer

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `2da8e22` - source: [zabapdoc_cl_adoc_pdf_writer.clas.abap](https://github.com/abap-documents/abap-pdf/blob/2da8e22a8ec6964c1a43de7bfcec461f817df61f/src/zabapdoc_cl_adoc_pdf_writer.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`reserve`](#reserve) | Take the next object number, for an object that is referenced before it can be written (the page tree by its pages) |
| [`set_object`](#set-object) | Write the body of a reserved object |
| [`add_object`](#add-object) | A new object, numbered here |
| [`set_stream`](#set-stream) | Write a reserved object as a stream. |
| [`set_crypt`](#set-crypt) | Encrypt every object written from now on - its strings and its stream - but the one of the encryption dictionary |
| [`set_raw`](#set-raw) | Write the body of a reserved object as it is: bytes in hex, a dictionary with its stream, copied from another file |
| [`add_stream`](#add-stream) | A new stream object, numbered here |
| [`render`](#render) | The file: header, the objects in the order of their numbers, cross-reference table and trailer |
| [`num`](#num) | A number as a PDF operand: no exponent, at most three decimals, no trailing zeros - 12, 0.5, -3.125 |
| [`hex`](#hex) | The bytes of a 7-bit ASCII text in hex, two characters per byte |
| [`hex_utf16`](#hex-utf16) | A text as a PDF text string in hex, UTF-16BE with its byte order mark - the form the information dictionary takes for a title in any script |
| [`hex_word`](#hex-word) | An integer as two bytes in hex, 0041 for 65 |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `compress` | importing | `abap_bool` | `abap_true` | deflate the streams (FlateDecode); a stream that does not get smaller, and every stream on a system without CL_ABAP_GZIP, is written as it is |

### reserve

*Instance method.* Take the next object number, for an object that is referenced before it can be written (the page tree by its pages)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### set_object

*Instance method.* Write the body of a reserved object

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  | the object number |
| `val` | importing | `clike` |  | the body - a dictionary, an array, a number; 7-bit ASCII |

### add_object

*Instance method.* A new object, numbered here

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the body - a dictionary, an array, a number; 7-bit ASCII |
| `result` | returning | `i` |  | the object number |

### set_stream

*Instance method.* Write a reserved object as a stream. Length and, when the stream is deflated here, Filter are added to the dictionary

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  | the object number |
| `dict` | importing | `clike` | optional | the entries of the stream dictionary, without the brackets |
| `content` | importing | `xstring` |  | the bytes of the stream |
| `compress` | importing | `abap_bool` | `abap_true` | abap_false for bytes that carry a filter of their own (a JPEG, the IDAT data of a PNG) |

### set_crypt

*Instance method.* Encrypt every object written from now on - its strings and its stream - but the one of the encryption dictionary

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `crypt` | importing | `REF TO zabapdoc_cl_adoc_pdf_crypt` |  | the key of the file |
| `id` | importing | `i` |  | the object of the encryption dictionary |

### set_raw

*Instance method.* Write the body of a reserved object as it is: bytes in hex, a dictionary with its stream, copied from another file

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  |  |
| `hex` | importing | `string` |  |  |

### add_stream

*Instance method.* A new stream object, numbered here

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `dict` | importing | `clike` | optional | the entries of the stream dictionary, without the brackets |
| `content` | importing | `xstring` |  | the bytes of the stream |
| `compress` | importing | `abap_bool` | `abap_true` | abap_false for bytes that carry a filter of their own |
| `result` | returning | `i` |  | the object number |

### render

*Instance method.* The file: header, the objects in the order of their numbers, cross-reference table and trailer

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | importing | `i` |  | the object number of the catalog |
| `info` | importing | `i` | `0` | the object number of the information dictionary, 0 for none |
| `version` | importing | `clike` | `` `1.4` `` | the version the header names: `1.7` for %PDF-1.7 |
| `id` | importing | `clike` | optional | the identifier of the file in hex, written twice as the trailer's /ID; empty for none |
| `encrypt` | importing | `i` | `0` | the object number of the encryption dictionary, 0 for none |
| `result` | returning | `xstring` |  |  |

### num

*Static method.* A number as a PDF operand: no exponent, at most three decimals, no trailing zeros - 12, 0.5, -3.125

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `numeric` |  |  |
| `result` | returning | `string` |  |  |

### hex

*Static method.* The bytes of a 7-bit ASCII text in hex, two characters per byte

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### hex_utf16

*Static method.* A text as a PDF text string in hex, UTF-16BE with its byte order mark - the form the information dictionary takes for a title in any script

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### hex_word

*Static method.* An integer as two bytes in hex, 0041 for 65

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `i` |  |  |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
