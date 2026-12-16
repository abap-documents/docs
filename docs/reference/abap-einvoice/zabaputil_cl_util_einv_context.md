# zabaputil_cl_util_einv_context

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-einvoice](/abap-einvoice/) at `9bbeaff` - source: [zabaputil_cl_util_einv_context.clas.abap](https://github.com/abap-documents/abap-einvoice/blob/9bbeaffb580f4a7d8c6c8b6e9fd319901338849c/src/zabaputil_cl_util_einv_context.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`class_constructor`](#class-constructor) | Fills the class data with the constants of cl_abap_char_utilities, cl_abap_typedescr and the other SAP classes the methods read |
| [`ui5_get_msg_type`](#ui5-get-msg-type) | Maps a SAP message type (E, A, X, W, S, I) to the UI5 message type |
| [`ui5_msg_box_format`](#ui5-msg-box-format) | Renders messages of any kind as type, title and text of a message box; skip if none is a message. |
| [`ui5_data_box_format`](#ui5-data-box-format) | Everything a message box can be built from that is NOT a message. |
| [`msg_get_t`](#msg-get-t) | Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table. |
| [`rtti_get_t_attri_by_include`](#rtti-get-t-attri-by-include) | Components of an included structure, includes resolved recursively. |
| [`expand_components`](#expand-components) | Resolves the includes of a component table recursively, at most 16 levels deep. |
| [`unassign_data`](#unassign-data) | Dereferences a reference to a data reference; initial if it is not bound |
| [`rtti_get_classname_by_ref`](#rtti-get-classname-by-ref) | Class name of an object reference. |
| [`c_trim`](#c-trim) | Removes leading and trailing blanks and tabs - line breaks stay |
| [`rtti_get_t_attri_by_oref`](#rtti-get-t-attri-by-oref) | All attributes of an object, public or not, with their type descriptions. |
| [`rtti_get_t_attri_by_any`](#rtti-get-t-attri-by-any) | Components of a structure, a table line or a reference to one, includes resolved. |
| [`rtti_get_type_kind`](#rtti-get-type-kind) | Type kind of a data object (cl_abap_typedescr=&gt;typekind_*) |
| [`rtti_check_clike`](#rtti-check-clike) | True if the data object is character-like |
| [`rtti_check_typekind_number`](#rtti-check-typekind-number) | whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. |
| [`sy_get`](#sy-get) | Date, time, user, system id and release of the current session. |
| [`uuid_get_c32`](#uuid-get-c32) | Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE). |
| [`conv_decode_x_base64`](#conv-decode-x-base64) | Decodes base64 text to binary. |
| [`conv_encode_x_base64`](#conv-encode-x-base64) | Encodes binary as base64 text. |
| [`conv_get_string_by_xstring`](#conv-get-string-by-xstring) | Converts UTF-8 binary to text. |
| [`conv_get_xstring_by_string`](#conv-get-xstring-by-string) | Converts text to UTF-8 binary. |
| [`rtti_check_printable`](#rtti-check-printable) | True if the value can go into a string template - character-like, hex or numeric. |
| [`error_get_source_position`](#error-get-source-position) | Program, include and line where an exception was raised. |
| [`error_get_attributes`](#error-get-attributes) | Public attributes of an exception object as name / value rows. |
| [`msg_get_type_rank`](#msg-get-type-rank) | The rank of a message type, the worse the higher: E, A and X 4, W 3, S 2, I 1, anything else 0 |
| [`msg_map`](#msg-map) | Sets one message component (id, no, type, text, v1..4, ...) by its name in a ty_s_msg message. |
| [`xml_reader_create`](#xml-reader-create) | A reader over an XML document, node by node and without building a tree - what a large document (the sheet of a workbook) needs. |
| [`xml_reader_next`](#xml-reader-next) | The next node of the document: an element opening (name, and its attributes when t_attribute is asked for), its text (value) or its end (name). |
| [`c_escape_html`](#c-escape-html) | Escapes a text for HTML. |
| [`c_escape_xml`](#c-escape-xml) | Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. |
| [`check_is_iban`](#check-is-iban) | True if the text is an IBAN: country, two check digits and up to 30 letters and digits, the check digits right (ISO 13616, modulo 97) and the length the one of the country where it is one of the SEPA area. |

### class_constructor

*Static method.* Fills the class data with the constants of cl_abap_char_utilities, cl_abap_typedescr and the other SAP classes the methods read

### ui5_get_msg_type

*Static method.* Maps a SAP message type (E, A, X, W, S, I) to the UI5 message type

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the SAP message type, upper or lower case, blanks around it ignored |
| `result` | returning | `string` |  | the UI5 type: Error for E, A and X, Warning for W, Success for S, Information for I and for anything else |

### ui5_msg_box_format

*Static method.* Renders messages of any kind as type, title and text of a message box; skip if none is a message. Type and title come from the most severe message. One message is the text; several give the headline `N Messages found:` as text and an HTML list of all texts as details. A plain text counts as one message of type information. Messages without a text are dropped.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data msg_get_t reads: an exception, a message structure or table, a log object, a plain text |
| `result` | returning | `ty_s_msg_box` |  | type error, warning, success or information, title the same capitalized; with skip = abap_true all other fields are empty |

### ui5_data_box_format

*Static method.* Everything a message box can be built from that is NOT a message. ui5_msg_box_format( ) is asked first and answers `skip` when nothing it was handed is a message - this is what runs then, so that a box the caller asked for always has something to show: a character value (its own text, markup moved into the details), a number, a table, a nested structure or tree, an object, a data reference. `text` gets a one-line headline, `details` the data itself rendered as HTML. Complex data that is initial answers `skip` - a call over an empty table stays as silent as it is over an empty message table. A character value never answers skip, not even an empty one - text is then empty. type and title are left to the caller.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data: a text, a number, a structure, a table, an object or a data reference |
| `result` | returning | `ty_s_msg_box` |  | text and details filled, type and title always empty; skip = abap_true when there is nothing to show |

### msg_get_t

*Static method.* Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table. A plain text becomes one message with that text and no type. A filled structure always gives one row, also when it has no message component - its text is then empty. A message with class and number but no text gets its text from the message class.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE any` | importing |  |  |  |
| `!val2 TYPE any` | importing |  | optional |  |
| `result` | returning | `ty_t_msg` |  | one row per message; empty for initial data, numbers, data references and object references that are not bound |

### rtti_get_t_attri_by_include

*Static method.* Components of an included structure, includes resolved recursively. Raises when the type is no structure and when the includes nest more than 16 levels deep.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!type TYPE REF TO cl_abap_datadescr` | importing |  |  |  |
| `depth` | importing | `i` | `0` | the include level reached so far - leave it at 0; more than 16 raises |
| `result` | returning | `abap_component_tab` |  | the components of the include, its own includes replaced by their components with the RENAMING suffix added to the names |

### expand_components

*Static method.* Resolves the includes of a component table recursively, at most 16 levels deep. Raises when the includes go deeper than 16 levels (a cyclic include) and for an include whose type is no structure.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `abap_component_tab` |  | the component table of a structure descriptor (get_components), its includes not yet resolved |
| `depth` | importing | `i` | `0` | the include level reached - leave it at 0, the recursion counts it up itself |
| `result` | returning | `abap_component_tab` |  | the components with every include replaced by its own; the suffix of an include is added to their names |

### unassign_data

*Static method.* Dereferences a reference to a data reference; initial if it is not bound

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | a data reference that points to another data reference |
| `result` | returning | `REF TO data` |  | the data reference val points to - a reference, not a copy of a value; initial when val is not bound |

### rtti_get_classname_by_ref

*Static method.* Class name of an object reference. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO object` |  | the object reference; an unbound one gives an empty name |
| `result` | returning | `string` |  | the class name without the CLASS= prefix of the absolute name |

### c_trim

*Static method.* Removes leading and trailing blanks and tabs - line breaks stay

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | the text, or any value that converts to a string; a string keeps its trailing blanks until here |
| `result` | returning | `string` |  | val without the blanks and tabs at both ends; the ones inside stay, a line break stays too |

### rtti_get_t_attri_by_oref

*Static method.* All attributes of an object, public or not, with their type descriptions. Raises for a reference that is not bound.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | a bound object reference |
| `result` | returning | `abap_attrdescr_tab` |  | the attributes table of the class description as RTTI holds it, not filtered by visibility here |

### rtti_get_t_attri_by_any

*Static method.* Components of a structure, a table line or a reference to one, includes resolved. Raises for a reference that is not bound, for includes nested more than 16 levels deep and for a value that is no structure and no table of structures - an elementary value, a table of them. The result is cached per type.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | a structure, an internal table with a structured line, or a bound data reference to one of the two |
| `result` | returning | `cl_abap_structdescr=>component_table` |  | the components, each include replaced by its components with the RENAMING suffix added to the names |

### rtti_get_type_kind

*Static method.* Type kind of a data object (cl_abap_typedescr=&gt;typekind_*)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data object; only its type is looked at, a reference is not followed |
| `result` | returning | `string` |  | the type kind as cl_abap_datadescr - get_data_type_kind gives it for val |

### rtti_check_clike

*Static method.* True if the data object is character-like

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data object; only its type is looked at |
| `result` | returning | `abap_bool` |  | abap_true for the type kinds c, string, n, d and t; abap_false for every other kind |

### rtti_check_typekind_number

*Static method.* whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. int8 by its value `8`, a constant lower releases do not have. Public for a caller that holds the type kind of a component, not its value

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the type kind, as rtti_get_type_kind or the type_kind of a type description gives it |
| `result` | returning | `abap_bool` |  | abap_false for every other kind - numeric text (n) and the generic decfloat kind are no numbers here |

### sy_get

*Static method.* Date, time, user, system id and release of the current session. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_sy` |  | datum, uzeit, uname, sysid and saprl as sy has them at the call |

### uuid_get_c32

*Static method.* Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE). Raises when neither CL_SYSTEM_UUID nor GUID_CREATE gives a UUID.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  | the UUID as 32 characters without hyphens |

### conv_decode_x_base64

*Static method.* Decodes base64 text to binary. Never raises: where the system has no base64 class the text is decoded in plain ABAP, up to the first character that is no base64.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the base64 text; line breaks and blanks in it are ignored |
| `result` | returning | `xstring` |  | the decoded bytes |

### conv_encode_x_base64

*Static method.* Encodes binary as base64 text. Never raises: where the system has no base64 class the text is built in plain ABAP.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes to encode; no bytes give an empty text |
| `result` | returning | `string` |  | the base64 text, filled with = to full groups of four characters |

### conv_get_string_by_xstring

*Static method.* Converts UTF-8 binary to text. Raises when the bytes are no valid UTF-8 (INVALID_UTF8) and when the system has no code page conversion class (UNSUPPORTED_CODEPAGE_API).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes of a text in UTF-8 |
| `result` | returning | `string` |  | the text the bytes stand for; empty for no bytes |

### conv_get_xstring_by_string

*Static method.* Converts text to UTF-8 binary. Raises only when neither CL_ABAP_CONV_CODEPAGE nor CL_ABAP_CONV_OUT_CE can convert on the system (UNSUPPORTED_CODEPAGE_API).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  | the text; an empty text gives no bytes |
| `result` | returning | `xstring` |  | the bytes of the text in UTF-8, without a byte order mark |

### rtti_check_printable

*Static method.* True if the value can go into a string template - character-like, hex or numeric. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data object; only its type is looked at, not its content |
| `result` | returning | `abap_bool` |  | abap_true for c, n, d, t, string, x and the numeric types; abap_false for xstring, structures, tables and references |

### error_get_source_position

*Static method.* Program, include and line where an exception was raised. Never raises: the result is empty for a reference that is not bound, when the runtime supplies no position and in the transpiled runtime (sy-saprl OPEN).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO cx_root` |  | the exception; a reference that is not bound gives an empty result |
| `result` | returning | `string` |  | program / include / line n - the include only when it differs from the program; empty when no position is known |

### error_get_attributes

*Static method.* Public attributes of an exception object as name / value rows. Lists only instance attributes with a non-initial character-like, numeric or hex value; PREVIOUS, TEXTID, IS_RESUMABLE and KERNEL_ERRID are left out. Never raises: the result is empty for a reference that is not bound and for a class that cannot be described.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO cx_root` |  | the exception; a reference that is not bound gives an empty result |
| `result` | returning | `ty_t_name_value` |  | n the attribute name, v its value as trimmed text; empty when no attribute has a value |

### msg_get_type_rank

*Static method.* The rank of a message type, the worse the higher: E, A and X 4, W 3, S 2, I 1, anything else 0

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the message type, upper or lower case, blanks around it ignored |
| `result` | returning | `i` |  | the rank, 0 to 4; 0 also for an empty value |

### msg_map

*Static method.* Sets one message component (id, no, type, text, v1..4, ...) by its name in a ty_s_msg message. Also maps ARBGB, TXTNR, NO, M_SEVERITY and TIME_STMP. Never raises: a TIME_STMP value that is no number leaves the timestamp empty.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  | the component name in upper case: ID, MSGID, NUMBER, MSGNO, TYPE, MSGTY, MESSAGE, TEXT, MESSAGE_V1, MSGV1, V1 and the like |
| `val` | importing | `data` |  | the value of that component; a table, a structure or a reference is ignored |
| `msg` | importing | `ty_s_msg` |  | the message built so far; it comes back with the one component set |
| `result` | returning | `ty_s_msg` |  | msg with the component set; msg unchanged for a name that is no message component |

### xml_reader_create

*Static method.* A reader over an XML document, node by node and without building a tree - what a large document (the sheet of a workbook) needs. The handle goes to xml_reader_next( ); it is the sXML reader, which is there on every release down to 7.02 and released on ABAP Cloud, and this class is the only one that names it. A text of blanks only arrives where it is all an element holds; the indentation between two elements is not reported. Raises when the reader cannot be created (XML_READER_ERROR). XML that is not well-formed raises in xml_reader_next.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the XML document as bytes |
| `result` | returning | `REF TO object` |  | the handle to pass to xml_reader_next |

### xml_reader_next

*Static method.* The next node of the document: an element opening (name, and its attributes when t_attribute is asked for), its text (value) or its end (name). Names come without their namespace prefix. kind is initial (cs_xml_node-end) behind the last node. Raises when the document is not well-formed XML or reader is no bound handle of xml_reader_create (XML_READER_ERROR). All four results are cleared first.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `reader` | importing | `REF TO object` |  | the handle from xml_reader_create |
| `kind` | exporting | `string` |  | a value of cs_xml_node: open, close or value - or end (initial) behind the last node |
| `name` | exporting | `string` |  | the element name for open and close; empty for a value |
| `value` | exporting | `string` |  | the text for kind value; empty otherwise |
| `t_attribute` | exporting | `ty_t_xml_attribute` |  | name and value of each attribute of an opening element; only read when it is asked for |

### c_escape_html

*Static method.* Escapes a text for HTML. Escapes the ampersand, both angle brackets, the double quote and the single quote - as the entities amp, lt, gt and quot and the character reference #39. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `result` | returning | `string` |  | the text with the five characters escaped; a line break and every other character stay as they are |

### c_escape_xml

*Static method.* Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. Degrades when the codepage API is missing - see the method. The two non-characters U+FFFE and U+FFFF are dropped as well. Never raises: on a system without a codepage API the forbidden characters are not dropped, everything else is escaped all the same.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `result` | returning | `string` |  | the escaped value, without quotes around it; the apostrophe stays as it is |

### check_is_iban

*Static method.* True if the text is an IBAN: country, two check digits and up to 30 letters and digits, the check digits right (ISO 13616, modulo 97) and the length the one of the country where it is one of the SEPA area. Blanks are ignored. Says nothing about whether the account exists. A country that is not in the list of fixed lengths is checked for 15 to 34 characters and for its check digits. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the IBAN; upper or lower case, with or without blanks between its groups |
| `result` | returning | `abap_bool` |  | abap_false also for a character that is no letter or digit, a hyphen included |

:::

<!-- generated:end -->
