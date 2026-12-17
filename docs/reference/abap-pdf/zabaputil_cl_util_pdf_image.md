# zabaputil_cl_util_pdf_image

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `41e5988` - source: [zabaputil_cl_util_pdf_image.clas.abap](https://github.com/abap-util/abap-pdf/blob/41e59886654559e1f7131d20531a8b9b1a75b2fb/src/zabaputil_cl_util_pdf_image.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`resource`](#resource) | The name of the image in the resource dictionary of the pages, `I1` |
| [`width`](#width) | The width in pixels |
| [`height`](#height) | The height in pixels |
| [`format`](#format) | `JPEG` or `PNG` |
| [`write`](#write) | Write the objects of the image |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | importing | `xstring` |  | the bytes of the .jpg or .png file |
| `resource` | importing | `clike` |  | the name in the resource dictionary, `I1` |

### resource

*Instance method.* The name of the image in the resource dictionary of the pages, `I1`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### width

*Instance method.* The width in pixels

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### height

*Instance method.* The height in pixels

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### format

*Instance method.* `JPEG` or `PNG`

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### write

*Instance method.* Write the objects of the image

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `writer` | importing | `REF TO zabaputil_cl_util_pdf_writer` |  | the file |
| `result` | returning | `i` |  | the object number of the image |

:::

<!-- generated:end -->
