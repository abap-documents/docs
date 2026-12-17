# zabaputil_cl_util_pdf_form

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5a9dc00` - source: [zabaputil_cl_util_pdf_form.clas.abap](https://github.com/abap-documents/abap-pdf/blob/5a9dc00534174ccafc2680fd6cda1fb28292e3dc/src/zabaputil_cl_util_pdf_form.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`new_form`](#new-form) | An empty form: A4 portrait, 20 mm margins |
| [`to_absolute`](#to-absolute) | The same form in the absolute layout: every element of the flow at the place and of the size the flow gives it, as an editor shows a form that is switched over to a canvas. |
| [`build`](#build) | The document of a form, to add to it or to look at its pages |
| [`render`](#render) | The PDF file of a form |
| [`fields`](#fields) | What the data offers a form: its values, its tables and their columns |
| [`stringify`](#stringify) | A form as text: what get( ) of a data class returns. |
| [`parse`](#parse) | The form of a text stringify( ) wrote. |
| [`form_of`](#form-of) | The form of a data class: what its get( ) returns, with the class as the form's data class |
| [`print`](#print) | The PDF file of a data class: its form, printed with its attributes |
| [`to_language`](#to-language) | A form in another language: every text that has a translation into it (t_translation) is replaced, the others stay; language is the one asked for. |
| [`texts`](#texts) | The texts of a form that can be translated, each once, in the order they stand in the form - what a translator is given |
| [`data_sample`](#data-sample) | An instance of a data class with values for a preview: what the class leaves initial gets a sample value - a text its name, a number a number, a table three rows. |
| [`check`](#check) | What a form names that the data does not have: placeholders, the sources of tables and images, the columns of tables. |
| [`sample`](#sample) | Sample values into what is initial of a structure, or of the public attributes of an object - what data_sample( ) does for a data class |
| [`resolve`](#resolve) | A text with its placeholders replaced by the components of the data |
| [`placeholders`](#placeholders) | The names a text puts in braces - {NAME}, {ADDRESS-CITY} -, in upper case, each once, in the order they come; without a format ({BSTDK:date}) |

### new_form

*Static method.* An empty form: A4 portrait, 20 mm margins

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_form` |  |  |

### to_absolute

*Static method.* The same form in the absolute layout: every element of the flow at the place and of the size the flow gives it, as an editor shows a form that is switched over to a canvas. A space and a page break are gone - their place is the distance between the others -, a fixed element keeps its position, and a form that is absolute already comes back as it is. The flow is laid out as build( ) lays it out. What the flow puts on a later page keeps the place it has there - an absolute form has one page to draw on, so it lands on the elements of the first one; a table that goes on over a page break is as high as its part on its first page.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `data` | importing | `any` | optional | the data the flow is laid out with - a text is as high as its lines with these values are. Without it, with the placeholders |
| `result` | returning | `ty_s_form` |  |  |

### build

*Static method.* The document of a form, to add to it or to look at its pages

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `data` | importing | `any` | optional | a structure with the components the form names, or an object with them as public attributes |
| `language` | importing | `clike` | optional | print the form in this language: to_language( ) first |
| `result` | returning | `REF TO zabaputil_cl_util_pdf` |  |  |

### render

*Static method.* The PDF file of a form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `data` | importing | `any` | optional | a structure with the components the form names, or an object with them as public attributes |
| `language` | importing | `clike` | optional | print the form in this language: to_language( ) first |
| `result` | returning | `xstring` |  |  |

### fields

*Static method.* What the data offers a form: its values, its tables and their columns

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `any` |  | a structure, or an object with public attributes |
| `result` | returning | `ty_t_field` |  |  |

### stringify

*Static method.* A form as text: what get( ) of a data class returns. XML, written the same on every release and runtime, without what is initial: &amp;lt;form version="1"&amp;gt;&amp;lt;FORMAT&amp;gt;A4&amp;lt;/FORMAT&amp;gt;...&amp;lt;T_ELEMENT&amp;gt;&amp;lt;item&amp;gt;...&amp;lt;/item&amp;gt;&amp;lt;/T_ELEMENT&amp;gt;&amp;lt;/form&amp;gt;

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `result` | returning | `string` |  |  |

### parse

*Static method.* The form of a text stringify( ) wrote. An empty text is an empty form (new_form( )); a component the text has and the form does not is read past, one it does not have is initial. Raises when the text is no form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `result` | returning | `ty_s_form` |  |  |

### form_of

*Static method.* The form of a data class: what its get( ) returns, with the class as the form's data class

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `REF TO zabaputil_if_util_pdf_data` |  | an instance of the data class |
| `result` | returning | `ty_s_form` |  |  |

### print

*Static method.* The PDF file of a data class: its form, printed with its attributes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `REF TO zabaputil_if_util_pdf_data` |  | an instance of the data class, its attributes filled |
| `language` | importing | `clike` | optional | print the form in this language, when it has its texts in it (t_translation): `de`, `fr-CH` |
| `result` | returning | `xstring` |  |  |

### to_language

*Static method.* A form in another language: every text that has a translation into it (t_translation) is replaced, the others stay; language is the one asked for. The texts of the sums a table prints without being told (`Total`, `Subtotal`, `Carried forward`, `Brought forward`) are translated like the others

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `language` | importing | `clike` |  | `de`, `fr-CH` - not case-sensitive; without a translation into `de-AT` those into `de` are taken |
| `result` | returning | `ty_s_form` |  |  |

### texts

*Static method.* The texts of a form that can be translated, each once, in the order they stand in the form - what a translator is given

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  |  |
| `result` | returning | `string_table` |  |  |

### data_sample

*Static method.* An instance of a data class with values for a preview: what the class leaves initial gets a sample value - a text its name, a number a number, a table three rows. Raises when the name is no class that implements zabaputil_if_util_pdf_data, or one that cannot be created without parameters

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the name of the class, as a form carries it |
| `result` | returning | `REF TO zabaputil_if_util_pdf_data` |  |  |

### check

*Static method.* What a form names that the data does not have: placeholders, the sources of tables and images, the columns of tables. A placeholder with a format this class does not know is reported as well; {page} and {pages} in the header, the footer and a text on every page are not

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_s_form` |  | the form |
| `data` | importing | `any` |  | a structure or an object, as for render( ) |
| `result` | returning | `ty_t_unknown` |  |  |

### sample

*Static method.* Sample values into what is initial of a structure, or of the public attributes of an object - what data_sample( ) does for a data class

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | changing | `any` |  | the structure or the object reference |

### resolve

*Static method.* A text with its placeholders replaced by the components of the data

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, `Dear {NAME}` |
| `data` | importing | `any` | optional | a structure or an object; without it the text comes back as it is |
| `result` | returning | `string` |  |  |

### placeholders

*Static method.* The names a text puts in braces - {NAME}, {ADDRESS-CITY} -, in upper case, each once, in the order they come; without a format ({BSTDK:date})

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string_table` |  |  |

:::

<!-- generated:end -->
