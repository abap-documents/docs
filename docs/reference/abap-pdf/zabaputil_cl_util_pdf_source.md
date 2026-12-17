# zabaputil_cl_util_pdf_source

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5a9dc00` - source: [zabaputil_cl_util_pdf_source.clas.abap](https://github.com/abap-documents/abap-pdf/blob/5a9dc00534174ccafc2680fd6cda1fb28292e3dc/src/zabaputil_cl_util_pdf_source.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`check`](#check) | What keeps a definition from being the model of a form: no class, no public section, no interface of a form, a structure that is not closed, an attribute declared twice - and, as information, a type that is neither declared in the class nor known to the system, which is printed as a single value. |
| [`class_name`](#class-name) | The name of the class a source defines, in upper case; empty when the text is no class |
| [`definition`](#definition) | The definition part of a class: CLASS ... |
| [`implementation`](#implementation) | What follows the definition part: the implementation, if the source has one |
| [`has_interface`](#has-interface) | The public section names an interface of a form (...IF_PDF_DATA) |
| [`sample_data`](#sample-data) | Data to print a preview with, for a class nobody can create: a structure with the public attributes the source declares, filled with sample values. |
| [`call_example`](#call-example) | How a program prints the form: an instance, a value for every attribute the source declares, one call |
| [`fields`](#fields) | What a form can name: the public instance attributes of the class, as zabaputil_cl_util_pdf_form=&gt;fields( ) lists them for an instance |
| [`form_text`](#form-text) | The text of the form in what somebody copied: the literals of the method get( ) of a class or of that method alone, or the text itself |
| [`method_get`](#method-get) | The method get( ) that returns a text |
| [`with_form`](#with-form) | The source of a class with another form: its method get( ) returns the text - replaced where the class has it, added where it does not |
| [`class_of_form`](#class-of-form) | The source of a class for a form that has none: an attribute for every field the form names - a text for a placeholder (a date, a time or a number for one with that format), a table with a text per column for a table element, a table with what its block names for a REPEAT element, bytes for an image (in a structure too: HEAD-LOGO) - and a get( ) that returns the text |

### check

*Static method.* What keeps a definition from being the model of a form: no class, no public section, no interface of a form, a structure that is not closed, an attribute declared twice - and, as information, a type that is neither declared in the class nor known to the system, which is printed as a single value. Not a syntax check: what the reader of declarations does not see, the activation of the class finds

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `ty_t_message` |  |  |

### class_name

*Static method.* The name of the class a source defines, in upper case; empty when the text is no class

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

### definition

*Static method.* The definition part of a class: CLASS ... DEFINITION up to its ENDCLASS. - the part somebody maintains as the model of a form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

### implementation

*Static method.* What follows the definition part: the implementation, if the source has one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

### has_interface

*Static method.* The public section names an interface of a form (...IF_PDF_DATA)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `abap_bool` |  |  |

### sample_data

*Static method.* Data to print a preview with, for a class nobody can create: a structure with the public attributes the source declares, filled with sample values. A type the source does not declare is a text. Unbound when the source declares nothing a structure can be made of

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `REF TO data` |  |  |

### call_example

*Static method.* How a program prints the form: an instance, a value for every attribute the source declares, one call

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the source of the class |
| `form_class` | importing | `string` |  | the class that prints (zabaputil_cl_util_pdf_form) |
| `classic` | importing | `abap_bool` | `abap_false` | statements a release before 7.40 compiles: CREATE OBJECT, a work area per table row, no inline declaration |
| `result` | returning | `string` |  |  |

### fields

*Static method.* What a form can name: the public instance attributes of the class, as zabaputil_cl_util_pdf_form=&gt;fields( ) lists them for an instance

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `zabaputil_cl_util_pdf_form=>ty_t_field` |  |  |

### form_text

*Static method.* The text of the form in what somebody copied: the literals of the method get( ) of a class or of that method alone, or the text itself

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

### method_get

*Static method.* The method get( ) that returns a text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | importing | `string` |  | the text of a form (zabaputil_cl_util_pdf_form=&gt;stringify) |
| `interface` | importing | `string` |  | the interface the method belongs to |
| `result` | returning | `string` |  |  |

### with_form

*Static method.* The source of a class with another form: its method get( ) returns the text - replaced where the class has it, added where it does not

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the source of the class |
| `text` | importing | `string` |  | the text of the form |
| `interface` | importing | `string` |  | the interface, for a class that does not name it |
| `result` | returning | `string` |  |  |

### class_of_form

*Static method.* The source of a class for a form that has none: an attribute for every field the form names - a text for a placeholder (a date, a time or a number for one with that format), a table with a text per column for a table element, a table with what its block names for a REPEAT element, bytes for an image (in a structure too: HEAD-LOGO) - and a get( ) that returns the text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `string` |  | the name of the class |
| `interface` | importing | `string` |  | the interface of a form |
| `form` | importing | `zabaputil_cl_util_pdf_form=>ty_s_form` |  | the form |
| `text` | importing | `string` |  | the text of the form |
| `types` | importing | `ty_t_typed` | optional | attributes that have a type of their own: they are declared with it, whatever the form names of them |
| `result` | returning | `string` |  |  |

:::

<!-- generated:end -->
