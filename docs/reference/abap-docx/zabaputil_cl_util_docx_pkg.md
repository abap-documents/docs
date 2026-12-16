# zabaputil_cl_util_docx_pkg

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `984d966` - source: [zabaputil_cl_util_docx_pkg.clas.abap](https://github.com/abap-documents/abap-docx/blob/984d966cb83aee9d3547bc0fe4658b1443a2a974/src/zabaputil_cl_util_docx_pkg.clas.abap)

&lt;p class="shorttext synchronized"&gt;docx - the package: ZIP, parts, relationships&lt;/p&gt; A package of the Open Packaging Conventions (ECMA-376 Part 2): the ZIP, the parts in it, their content types and their relationships. It knows nothing about Word - a library for another Office format can take it. A part is named as in the ZIP, without a leading slash (word/document.xml); names are compared without regard to case, as the conventions compare them. The relationships of the package itself are those of the part with the empty name. The XML of [Content_Types].xml and of a relationships part is changed where a change needs it and kept as it came in everywhere else; a part that was not changed goes into render( ) byte for byte as load( ) found it. The class also holds the small scanner of XML tags the DOCX classes share: xml_tags( ) finds the tags of a text with their offsets, so that a caller changes a document where it has to and leaves the rest untouched.

## Methods

| Method | |
| --- | --- |
| [`load`](#load) | Opens a package. |
| [`parts`](#parts) | The parts of the package in the order of the ZIP, [Content_Types].xml not among them. |
| [`has`](#has) | True when the package has the part. |
| [`get`](#get) | The bytes of a part. |
| [`get_text`](#get-text) | The text of a part of XML, read as UTF-8. |
| [`rels`](#rels) | The relationships of a part. |
| [`set`](#set) | Replaces the bytes of a part. |
| [`set_text`](#set-text) | Replaces the text of a part of XML, written as UTF-8. |
| [`add`](#add) | Adds a part. |
| [`add_rel`](#add-rel) | Adds a relationship to a part. |
| [`remove`](#remove) | Removes a part with its relationships. |
| [`render`](#render) | The package as a ZIP. |
| [`rels_name`](#rels-name) | The name of the part that holds the relationships of a part. |
| [`xml_tags`](#xml-tags) | The tags of an XML text, in their order. |
| [`xml_nodes`](#xml-nodes) | The tags of an XML text with their place in the tree: for every tag the index of its counterpart (match) and of the element it stands in (parent). |
| [`xml_prefix`](#xml-prefix) | The prefix the root element binds to a namespace, with its colon. |
| [`xml_attr`](#xml-attr) | The value of an attribute of a tag, its references resolved. |

### load

*Static method.* Opens a package.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes of the ZIP |
| `result` | returning | `REF TO zabaputil_cl_util_docx_pkg` |  | the package |

Raises `zabaputil_cx_util_docx_error` - the bytes are no ZIP, or it has no [Content_Types].xml.

### parts

*Instance method.* The parts of the package in the order of the ZIP, [Content_Types].xml not among them.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_t_part` |  | name and content type of every part |

### has

*Instance method.* True when the package has the part.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `result` | returning | `abap_bool` |  | abap_true when it is there |

### get

*Instance method.* The bytes of a part.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `result` | returning | `xstring` |  | its bytes |

Raises `zabaputil_cx_util_docx_error` - the package has no such part.

### get_text

*Instance method.* The text of a part of XML, read as UTF-8.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `result` | returning | `string` |  | its text |

Raises `zabaputil_cx_util_docx_error` - the package has no such part.

### rels

*Instance method.* The relationships of a part.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  | optional |  |
| `result` | returning | `ty_t_rel` |  | the relationships in the order they are written; empty when the part has none |

### set

*Instance method.* Replaces the bytes of a part.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `!content TYPE xstring` | importing |  |  |  |

Raises `zabaputil_cx_util_docx_error` - the package has no such part.

### set_text

*Instance method.* Replaces the text of a part of XML, written as UTF-8.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `!text TYPE string` | importing |  |  |  |

Raises `zabaputil_cx_util_docx_error` - the package has no such part.

### add

*Instance method.* Adds a part. An Override goes into [Content_Types].xml unless the Default of the extension already gives the content type.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |
| `!content TYPE xstring` | importing |  |  |  |
| `!content_type TYPE clike` | importing |  |  |  |

Raises `zabaputil_cx_util_docx_error` - the part is there already, or a name or content type is empty.

### add_rel

*Instance method.* Adds a relationship to a part. The relationships part is created when the part has none.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!part TYPE clike` | importing |  |  |  |
| `!type TYPE clike` | importing |  |  |  |
| `!target TYPE clike` | importing |  |  |  |
| `!external TYPE abap_bool DEFAULT abap_false` | importing |  |  |  |
| `result` | returning | `string` |  | the new id, unique among the relationships of the part: rId4 |

Raises `zabaputil_cx_util_docx_error` - the source is not in the package, or type or target is empty.

### remove

*Instance method.* Removes a part with its relationships. Its Override, its own relationships part and every relationship of another part that targets it go too.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  |  |  |

Raises `zabaputil_cx_util_docx_error` - the package has no such part, or it is [Content_Types].xml.

### render

*Instance method.* The package as a ZIP. [Content_Types].xml is its first file, the parts follow in the order load( ) found them, the added ones behind them. A part that was not changed holds the bytes load( ) found.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `xstring` |  | the bytes of the ZIP |

Raises `zabaputil_cx_util_docx_error` - the ZIP cannot be written.

### rels_name

*Static method.* The name of the part that holds the relationships of a part.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!name TYPE clike` | importing |  | optional |  |
| `result` | returning | `string` |  | word/_rels/document.xml.rels; _rels/.rels for the package |

### xml_tags

*Static method.* The tags of an XML text, in their order. Text between the tags is not reported; a comment, a CDATA section, a declaration or an instruction is one tag of the kind other.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!xml TYPE string` | importing |  |  |  |
| `result` | returning | `ty_t_tag` |  | offset, length, name and kind of every tag |

Raises `zabaputil_cx_util_docx_error` - a tag is not closed.

### xml_nodes

*Static method.* The tags of an XML text with their place in the tree: for every tag the index of its counterpart (match) and of the element it stands in (parent). A close tag without its open tag - in a piece of a document - has no match.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!xml TYPE string` | importing |  |  |  |
| `result` | returning | `ty_t_node` |  | the tags of xml_tags( ) with match and parent |

Raises `zabaputil_cx_util_docx_error` - a tag is not closed.

### xml_prefix

*Static method.* The prefix the root element binds to a namespace, with its colon.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!xml TYPE string` | importing |  |  |  |
| `!namespace TYPE string` | importing |  |  |  |
| `!fallback TYPE string` | importing |  | optional |  |
| `result` | returning | `string` |  | w: for xmlns:w="...", empty for xmlns="...", else the fallback |

Raises `zabaputil_cx_util_docx_error` - a tag is not closed.

### xml_attr

*Static method.* The value of an attribute of a tag, its references resolved.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!tag TYPE string` | importing |  |  |  |
| `!name TYPE string` | importing |  |  |  |
| `result` | returning | `string` |  | the value; empty when the tag has no such attribute |

:::

<!-- generated:end -->
