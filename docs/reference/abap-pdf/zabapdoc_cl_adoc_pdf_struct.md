# zabapdoc_cl_adoc_pdf_struct

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `102bad8` - source: [zabapdoc_cl_adoc_pdf_struct.clas.abap](https://github.com/abap-documents/abap-pdf/blob/102bad8a63d760636ab20a647b05bebbac5d7a75/src/zabapdoc_cl_adoc_pdf_struct.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`activate`](#activate) | Switch the structure on: the root of the tree, a Document, is made |
| [`is_active`](#is-active) | Whether activate( ) switched the structure on |
| [`add`](#add) | A new element |
| [`open`](#open) | Open an element: what is added from now on belongs to it, until close( ) |
| [`close`](#close) | Close the open element: the one that was open before is again |
| [`last_element`](#last-element) | How many elements there are: the number of the last one |
| [`current`](#current) | The open element - the Document when none was opened |
| [`tag`](#tag) | The structure type of an element |
| [`content`](#content) | Marked content of a page is content of an element - what zabapdoc_cl_adoc_pdf_page=&gt;tag_begin calls |
| [`annotation`](#annotation) | An annotation of a page - a link - is content of an element |
| [`reset_annotations`](#reset-annotations) | Forget the annotations: a file that is written once more numbers its objects anew, and registers them again |
| [`write`](#write) | Write the objects of the tree |

### activate

*Instance method.* Switch the structure on: the root of the tree, a Document, is made

### is_active

*Instance method.* Whether activate( ) switched the structure on

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `abap_bool` |  |  |

### add

*Instance method.* A new element

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `tag` | importing | `clike` |  | its standard structure type: P, H1 ... H6, Table, TR, TH, TD, L, LI, Lbl, LBody, Figure, Link, Sect, Div, Span, ... |
| `parent` | importing | `i` | `0` | the element it belongs to; 0 for the open one |
| `alt` | importing | `clike` | optional | what it shows, for a reader that cannot see it - a Figure needs it |
| `scope` | importing | `clike` | optional | of a TH: Column, Row or Both - what it is the header of |
| `lang` | importing | `clike` | optional | its language when it is not the one of the document, `en-US` |
| `result` | returning | `i` |  | the element, for parent, open( ) and tag_begin( ) |

### open

*Instance method.* Open an element: what is added from now on belongs to it, until close( )

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `tag` | importing | `clike` | optional | a new element of this type, below the open one |
| `id` | importing | `i` | `0` | or an element there is, from add( ) |
| `alt` | importing | `clike` | optional |  |
| `result` | returning | `i` |  |  |

### close

*Instance method.* Close the open element: the one that was open before is again

### last_element

*Instance method.* How many elements there are: the number of the last one

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### current

*Instance method.* The open element - the Document when none was opened

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `i` |  |  |

### tag

*Instance method.* The structure type of an element

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  |  |
| `result` | returning | `string` |  |  |

### content

*Instance method.* Marked content of a page is content of an element - what zabapdoc_cl_adoc_pdf_page=&gt;tag_begin calls

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  | the element |
| `page` | importing | `REF TO object` |  | the page |
| `mcid` | importing | `i` |  | the identifier of the marked content on that page: 0, 1, 2 ... in the order they are registered |

### annotation

*Instance method.* An annotation of a page - a link - is content of an element

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | importing | `i` |  | the element, a Link |
| `page` | importing | `REF TO object` |  | the page |
| `object` | importing | `i` |  | the number of the annotation object |
| `key` | importing | `i` |  | the StructParent of the annotation: a number no page and no other annotation has |

### reset_annotations

*Instance method.* Forget the annotations: a file that is written once more numbers its objects anew, and registers them again

### write

*Instance method.* Write the objects of the tree

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `writer` | importing | `REF TO zabapdoc_cl_adoc_pdf_writer` |  | the file |
| `t_page` | importing | `ty_t_page` |  | every page of the document in its order, with the number of its object - a page's StructParents is its index here, from 0 |
| `result` | returning | `i` |  | the number of the structure tree root, for the catalog; 0 while switched off |

:::

<!-- generated:end -->
