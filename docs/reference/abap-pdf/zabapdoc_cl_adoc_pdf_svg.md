# zabapdoc_cl_adoc_pdf_svg

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `c84a938` - source: [zabapdoc_cl_adoc_pdf_svg.clas.abap](https://github.com/abap-documents/abap-pdf/blob/c84a938338d72664c715f0c402f4db3a1c7a5c2c/src/zabapdoc_cl_adoc_pdf_svg.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`is_svg`](#is-svg) | The bytes are an SVG file: a text that has an svg element - and no PNG or JPEG file |
| [`create`](#create) | A picture. |
| [`width`](#width) | The width of the picture in its own units: of its viewBox, or its width attribute |
| [`height`](#height) | The height of the picture in its own units |
| [`draw`](#draw) | Draws the picture into a box of a page |
| [`skipped`](#skipped) | What the picture has and the page has not, each once: gradient, clipPath, mask, filter, pattern, image, use, style, the name of a colour that is none |

### is_svg

*Static method.* The bytes are an SVG file: a text that has an svg element - and no PNG or JPEG file

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `abap_bool` |  |  |

### create

*Static method.* A picture. Raises when the text has no svg element

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the SVG file as text |
| `result` | returning | `REF TO zabapdoc_cl_adoc_pdf_svg` |  |  |

### width

*Instance method.* The width of the picture in its own units: of its viewBox, or its width attribute

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### height

*Instance method.* The height of the picture in its own units

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `f` |  |  |

### draw

*Instance method.* Draws the picture into a box of a page

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `pdf` | importing | `REF TO zabapdoc_cl_adoc_pdf` |  | the document of the page |
| `page` | importing | `REF TO zabapdoc_cl_adoc_pdf_page` |  | the page |
| `x` | importing | `numeric` |  | the left edge |
| `y` | importing | `numeric` |  | the top edge |
| `w` | importing | `numeric` | `0` | the width; 0 for what the height makes of it |
| `h` | importing | `numeric` | `0` | the height; 0 for what the width makes of it. Without both a unit of the picture is 1/96 inch |
| `font` | importing | `REF TO zabapdoc_if_adoc_pdf_font` | optional | the font of its texts; Helvetica and its cuts without |

### skipped

*Instance method.* What the picture has and the page has not, each once: gradient, clipPath, mask, filter, pattern, image, use, style, the name of a colour that is none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
