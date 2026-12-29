# zabapdoc_cl_adoc_pdf_context

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `c84a938` - source: [zabapdoc_cl_adoc_pdf_context.clas.abap](https://github.com/abap-documents/abap-pdf/blob/c84a938338d72664c715f0c402f4db3a1c7a5c2c/src/zabapdoc_cl_adoc_pdf_context.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`class_constructor`](#class-constructor) | Fills the class data with the constants of cl_abap_char_utilities, cl_abap_typedescr and the other SAP classes the methods read |
| [`ui5_get_msg_type`](#ui5-get-msg-type) | Maps a SAP message type (E, A, X, W, S, I) to the UI5 message type |
| [`ui5_msg_box_format`](#ui5-msg-box-format) | Renders messages of any kind as type, title and text of a message box; skip if none is a message. |
| [`ui5_data_box_format`](#ui5-data-box-format) | Everything a message box can be built from that is NOT a message. |
| [`msg_get_t`](#msg-get-t) | Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table. |
| [`rtti_check_table_standard`](#rtti-check-table-standard) | Is the data object behind the reference a STANDARD table - false for a sorted or hashed table, for anything that is no table, and for a reference RTTI cannot describe. |
| [`rtti_get_flat_components`](#rtti-get-flat-components) | The components of the FLAT structure behind a data reference - the structure itself, or the line of the table it points to - each with its json_kind (see the type). |
| [`rtti_get_t_attri_by_include`](#rtti-get-t-attri-by-include) | Components of a structure with its includes resolved - the included view of the structure (cl_abap_structdescr-&gt;get_included_view), which is what rtti_get_flat_components and ajson read: every component under the name the structure addresses it by, the RENAMING suffix of an include added, an include of an include resolved. |
| [`unassign_data`](#unassign-data) | Dereferences a reference to a data reference; initial if it is not bound |
| [`rtti_get_classname_by_ref`](#rtti-get-classname-by-ref) | Class name of an object reference. |
| [`x_raise`](#x-raise) | Raises zabapdoc_cx_adoc_pdf_error with the given text |
| [`time_get_timestampl`](#time-get-timestampl) | Current UTC timestamp, long form |
| [`time_get_timestamp`](#time-get-timestamp) | The current time stamp in whole seconds, as GET TIME STAMP fills a TIMESTAMP: truncated. |
| [`c_trim`](#c-trim) | Removes leading and trailing blanks and tabs - line breaks stay |
| [`rtti_get_t_attri_by_oref`](#rtti-get-t-attri-by-oref) | All attributes of an object, public or not, with their type descriptions. |
| [`rtti_get_t_attri_by_any`](#rtti-get-t-attri-by-any) | Components of a structure, a table line or a reference to one, includes resolved. |
| [`rtti_get_t_type_node_by_name`](#rtti-get-t-type-node-by-name) | A type of the dictionary - a data element, a structure, a table type - or of a class (ZCL_X=&gt;TY_S_ROW) as nodes. |
| [`rtti_create_data_by_nodes`](#rtti-create-data-by-nodes) | Data of a type given as nodes, as rtti_get_t_type_node_by_name reads them or a caller builds them: a structure of its components, a table of its row, an elementary type of its type, length and decimals - a type without a length gets the default of the language, P 8 with its decimals. |
| [`rtti_get_type_kind`](#rtti-get-type-kind) | Type kind of a data object (cl_abap_typedescr=&gt;typekind_*) |
| [`rtti_check_clike`](#rtti-check-clike) | True if the data object is character-like |
| [`rtti_check_typekind_number`](#rtti-check-typekind-number) | whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. |
| [`c_pad_left`](#c-pad-left) | Fills a text on the left up to a length (default pad character 0) |
| [`c_pad_right`](#c-pad-right) | Fills a text on the right up to a length |
| [`c_truncate`](#c-truncate) | Cuts a text to a maximum length and ends it with an ellipsis |
| [`barcode_gs1_parse`](#barcode-gs1-parse) | Splits a GS1 barcode into its element strings. |
| [`barcode_gs1_build`](#barcode-gs1-build) | Builds a GS1 element string from AI/value pairs - the inverse of barcode_gs1_parse. |
| [`barcode_gs1_calc_check_digit`](#barcode-gs1-calc-check-digit) | The GS1 check digit (modulo 10, weights 3-1 from the right) for the digits of a GTIN-8/12/13/14, GLN, SSCC etc. |
| [`check_is_gs1_check_digit`](#check-is-gs1-check-digit) | abap_true if the last digit of val is the correct GS1 check digit. |
| [`conv_get_xstring_by_bintab`](#conv-get-xstring-by-bintab) | The bytes of a binary table (SOLIX, BAPICONTEN, W3MIME, TLINE holding raw bytes, ...) as one xstring - the inverse of conv_get_bintab_by_xstring. |
| [`check_abap_cloud`](#check-abap-cloud) | True if the system is ABAP Cloud - decided once by whether the classic DDIC can be described. |
| [`sy_get`](#sy-get) | Date, time, user, system id and release of the current session. |
| [`uuid_get_c32`](#uuid-get-c32) | Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE). |
| [`conv_decode_x_base64`](#conv-decode-x-base64) | Decodes base64 text to binary. |
| [`conv_encode_x_base64`](#conv-encode-x-base64) | Encodes binary as base64 text. |
| [`conv_get_string_by_xstring`](#conv-get-string-by-xstring) | Converts UTF-8 binary to text. |
| [`conv_get_xstring_by_string`](#conv-get-xstring-by-string) | Converts text to UTF-8 binary. |
| [`conv_get_bintab_by_xstring`](#conv-get-bintab-by-xstring) | Cut an XSTRING into the lines of a binary table, as SCMS_XSTRING_TO_BINARY does - without the function module, so it runs on ABAP Cloud too. |
| [`rtti_check_printable`](#rtti-check-printable) | True if the value can go into a string template - character-like, byte-like or numeric. |
| [`error_get_source_position`](#error-get-source-position) | Program, include and line where an exception was raised. |
| [`error_get_attributes`](#error-get-attributes) | Public attributes of an exception object as name / value rows. |
| [`msg_get_type_rank`](#msg-get-type-rank) | The rank of a message type, the worse the higher: E, A and X 4, W 3, S 2, I 1, anything else 0 |
| [`msg_map`](#msg-map) | Sets one message component (id, no, type, text, v1..4, ...) by its name in a ty_s_msg message. |
| [`gzip_compress`](#gzip-compress) | DEFLATE (RFC 1951) of bytes, without any header - what CL_ABAP_GZIP writes. |
| [`gzip_decompress`](#gzip-decompress) | The bytes of a DEFLATE stream (RFC 1951, no header). |
| [`zlib_compress`](#zlib-compress) | A zlib stream (RFC 1950): the two header bytes 78 9C, the DEFLATE data and the Adler-32 of the input. |
| [`zlib_decompress`](#zlib-decompress) | The bytes of a zlib stream (RFC 1950). |
| [`hash_adler32`](#hash-adler32) | Adler-32 of bytes, as four bytes in network byte order - the checksum that ends a zlib stream. |
| [`c_get_codepoints`](#c-get-codepoints) | The Unicode code points of a text, one row per character. |
| [`c_escape_html`](#c-escape-html) | Escapes a text for HTML. |
| [`c_escape_xml`](#c-escape-xml) | Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. |
| [`num_round`](#num-round) | Rounds a number to a number of decimals (half up by default). |
| [`cur_get_decimals`](#cur-get-decimals) | Number of decimals of a currency. |
| [`cur_amount_to_external`](#cur-amount-to-external) | Converts an amount from the internal two-decimal form to the decimals of its currency. |
| [`conv_get_text_by_user`](#conv-get-text-by-user) | A value as the current user reads it: a date or a time in the user's format (DATE = USER, TIME = USER), a number with the user's separators (NUMBER = USER). |
| [`hash_calculate`](#hash-calculate) | Hash of a text as hex (SHA-256 by default). |
| [`hash_calculate_raw`](#hash-calculate-raw) | The hash of bytes, as bytes - MD5, SHA1, SHA256, ... |
| [`rtti_check_class_impl_intf`](#rtti-check-class-impl-intf) | True if the class implements the interface. |
| [`rtti_get_class_load_error`](#rtti-get-class-load-error) | The exception that loading a class raises; initial if it loads or does not exist. |
| [`rtti_get_ref_type_name`](#rtti-get-ref-type-name) | Name of the type a reference variable is typed with. |
| [`time_get_iso_by_stamp`](#time-get-iso-by-stamp) | A UTC time stamp as an ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ` - `0000-00-00T00:00:00Z` for an initial one and for one that is no valid point in time. |
| [`time_get_iso_by_stampl`](#time-get-iso-by-stampl) | The same for a long time stamp, with its fraction - `YYYY-MM-DDTHH:MM:SS.fZ`, the trailing zeros of the fraction dropped and a single 0 left of an empty one (format_timestampl of ajson). |
| [`currency_get_decimals`](#currency-get-decimals) | The decimals of a currency: TCURX on premise, I_Currency on ABAP Cloud - 2 for one the system does not list (SAP's rule: a currency without an entry has two). |
| [`unit_get_decimals`](#unit-get-decimals) | The decimals a unit of measure is shown with: T006-DECAN on premise, I_UnitOfMeasure on ABAP Cloud - -1 for a unit the system does not list, or that cannot be read. |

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

*Static method.* Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table. A plain text becomes one message with that text and no type. A filled structure always gives one row, also when it has no message component - its text is then empty. A table of structures without any message component gives no row at all: its rows are data, not messages, and none of them is read. A message with class and number but no text gets its text from the message class.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE any` | importing |  |  |  |
| `!val2 TYPE any` | importing |  | optional |  |
| `result` | returning | `ty_t_msg` |  | one row per message; empty for initial data, numbers, data references, object references that are not bound and a table whose rows have no message component |

### rtti_check_table_standard

*Static method.* Is the data object behind the reference a STANDARD table - false for a sorted or hashed table, for anything that is no table, and for a reference RTTI cannot describe. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO data` |  | the data reference; an unbound one answers abap_false |
| `result` | returning | `abap_bool` |  | abap_true only for a standard table; abap_false in every other case |

### rtti_get_flat_components

*Static method.* The components of the FLAT structure behind a data reference - the structure itself, or the line of the table it points to - each with its json_kind (see the type). The components of an include are listed in its place, under the names the structure addresses them by (a RENAMING WITH SUFFIX applied, an include of an include resolved): the included view of the structure, which is what ajson walks. A table of any kind is asked for its row type - standard, sorted or hashed; the answer does not say which (see rtti_check_table_standard). Empty when the reference points to anything else (a scalar, a table of scalars), when any component - an included one too - is no elementary one (a nested structure, a table, a reference), or when a component has no json_kind - so a caller that gets rows can write every cell of every row as a scalar, and one that gets none takes the general road. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO data` |  | a data reference to a structure or to a table of structures of any table kind; an unbound one gives an empty result |
| `result` | returning | `ty_t_flat_comp` |  | one row per component in the order of the structure: its name and its json_kind - B, N, P, S, D, T, U or L |

### rtti_get_t_attri_by_include

*Static method.* Components of a structure with its includes resolved - the included view of the structure (cl_abap_structdescr-&gt;get_included_view), which is what rtti_get_flat_components and ajson read: every component under the name the structure addresses it by, the RENAMING suffix of an include added, an include of an include resolved. Raises when the type is no structure.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!type TYPE REF TO cl_abap_datadescr` | importing |  |  |  |
| `result` | returning | `abap_component_tab` |  | one row per component, name and type; no row is an include (as_include and suffix are initial) |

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

### x_raise

*Static method.* Raises zabapdoc_cx_adoc_pdf_error with the given text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `v` | importing | `clike` | `` `CX_SY_SUBRC` `` | the text of the exception; default CX_SY_SUBRC |

### time_get_timestampl

*Static method.* Current UTC timestamp, long form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestampl` |  | the current moment in UTC, as YYYYMMDDhhmmss with seven decimals |

### time_get_timestamp

*Static method.* The current time stamp in whole seconds, as GET TIME STAMP fills a TIMESTAMP: truncated. time_get_timestampl assigned to a TIMESTAMP field rounds instead, and can land a second in the future.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestamp` |  | the current moment in UTC, as YYYYMMDDhhmmss |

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

### rtti_get_t_type_node_by_name

*Static method.* A type of the dictionary - a data element, a structure, a table type - or of a class (ZCL_X=&gt;TY_S_ROW) as nodes. The components of an include are components of the structure; a reference is left out. Empty where the system has no such data type, as a runtime without a dictionary has none. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the name of the type |
| `depth` | importing | `i` | `4` | the levels of structures and tables read below the type itself |
| `result` | returning | `ty_t_type_node` |  | the nodes, the type itself first with id 1 and parent 0; empty for an empty or unknown name and for a class or an interface |

### rtti_create_data_by_nodes

*Static method.* Data of a type given as nodes, as rtti_get_t_type_node_by_name reads them or a caller builds them: a structure of its components, a table of its row, an elementary type of its type, length and decimals - a type without a length gets the default of the language, P 8 with its decimals. A structure without a component, a D the system does not know and an elementary type it cannot create are a STRING. Unbound without a node of parent 0. A component without a name or with a name used before is left out, a table without a row node is a table of strings. cx_sy_struct_creation and cx_sy_table_creation reach the caller.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_t_type_node` |  | the nodes; a kind other than S, T and D is read as elementary; DECFLOAT16 becomes a STRING, and where the system does not know them, INT1, INT2 and INT8 become I and UTCLONG a STRING |
| `result` | returning | `REF TO data` |  | a reference to new, initial data of the type; unbound when no node has parent 0 or that node has id 0 |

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

### c_pad_left

*Static method.* Fills a text on the left up to a length (default pad character 0)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text; one that is already len characters or longer comes back as it is, not cut |
| `len` | importing | `i` |  | the length of the result in characters |
| `pad` | importing | `c` | `'0'` | the fill; a blank fills with blanks, several characters are repeated and cut to the missing length |
| `result` | returning | `string` |  | val with the fill in front of it |

### c_pad_right

*Static method.* Fills a text on the right up to a length

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text; one that is already len characters or longer comes back as it is, not cut |
| `len` | importing | `i` |  | the length of the result in characters |
| `pad` | importing | `c` | `' '` | the fill, default a blank; several characters are repeated and cut to the missing length |
| `result` | returning | `string` |  | val with the fill behind it |

### c_truncate

*Static method.* Cuts a text to a maximum length and ends it with an ellipsis

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text; one of at most max characters comes back unchanged |
| `max` | importing | `i` |  | the length of the result in characters, the ellipsis included; 0 or less gives an empty text |
| `ellipsis` | importing | `string` | `` `...` `` | put at the end of a text that was cut; left out when max is not longer than the ellipsis itself |
| `result` | returning | `string` |  | never longer than max |

### barcode_gs1_parse

*Static method.* Splits a GS1 barcode into its element strings. Accepts the raw scanner output (optional symbology identifier such as `]C1`/`]d2`/`]Q3`, variable-length fields terminated by the group separator GS, ASCII 29) and the human-readable form `(01)09506000134352(10)ABC123`. Raises zabapdoc_cx_adoc_pdf_error for an unknown AI, a field that is too short or too long, non-digits in a numeric field, an invalid date or (check_digit = abap_true) a wrong check digit in a GS1 key (SSCC, GTIN, GLN, GSIN, GSRN, GDTI, GCN, GRAI, ITIP). Also raises for an AI without a value and, in the form with brackets, for a missing closing bracket. A date with day 00 comes back as the last day of its month.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the scan as received, or the form with the AIs in brackets; CR/LF and blanks around it are dropped |
| `separator` | importing | `clike` | optional | additional group separator a scanner sends instead of GS, e.g. `\|` or `~` |
| `check_digit` | importing | `abap_bool` | `abap_true` | abap_false accepts a wrong check digit in the GS1 keys |
| `ref_date` | importing | `d` | optional | reference date for the century of YYMMDD dates (GS1 sliding window), default today |
| `result` | returning | `ty_t_gs1` |  | one row per element string, in the order of the barcode; empty for an empty val |

### barcode_gs1_build

*Static method.* Builds a GS1 element string from AI/value pairs - the inverse of barcode_gs1_parse. A group separator is inserted after every field that is followed by another one, except for the AIs whose length every reader knows (00-04, 11-20, 31-36, 41). Raises for an unknown AI - except with human_readable = abap_true, where every AI is written as given. The values are not checked, neither their length nor their characters.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `t_gs1` | importing | `ty_t_gs1` |  | the elements in the order to write them; only ai and value are read |
| `separator` | importing | `clike` | optional | separator instead of GS (ASCII 29) |
| `human_readable` | importing | `abap_bool` | `abap_false` | abap_true: `(01)...(10)...` for the label text |
| `check_digit` | importing | `abap_bool` | `abap_false` | abap_true: the value of a GS1 key that ends with a check digit (SSCC, GTIN, GLN, GSIN, GSRN, GDTI, GCN, GRAI), given as its digits one short, gets the check digit; a value of the full length stays as it is |
| `result` | returning | `string` |  | the element string; empty for an empty table |

### barcode_gs1_calc_check_digit

*Static method.* The GS1 check digit (modulo 10, weights 3-1 from the right) for the digits of a GTIN-8/12/13/14, GLN, SSCC etc. without the check digit. Raises for an empty value and for one that holds anything but digits.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the digits without the check digit; blanks around them are dropped, the number of digits is not checked |
| `result` | returning | `string` |  | the check digit, one character 0 to 9 |

### check_is_gs1_check_digit

*Static method.* abap_true if the last digit of val is the correct GS1 check digit. Never raises: a text of fewer than two characters or with anything but digits is abap_false.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the whole number with its check digit at the end (GTIN, GLN, SSCC); blanks and tabs around it are ignored |
| `result` | returning | `abap_bool` |  | abap_false for a wrong check digit |

### conv_get_xstring_by_bintab

*Static method.* The bytes of a binary table (SOLIX, BAPICONTEN, W3MIME, TLINE holding raw bytes, ...) as one xstring - the inverse of conv_get_bintab_by_xstring.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `STANDARD TABLE` |  | the internal table with the raw bytes; every line is taken in its full width |
| `length` | importing | `i` | optional | number of bytes to keep, default all lines in full |
| `result` | returning | `xstring` |  | all bytes in one piece; empty for an empty table |

### check_abap_cloud

*Static method.* True if the system is ABAP Cloud - decided once by whether the classic DDIC can be described. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `abap_bool` |  | abap_true on ABAP Cloud, abap_false on a system with the classic DDIC |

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

### conv_get_bintab_by_xstring

*Static method.* Cut an XSTRING into the lines of a binary table, as SCMS_XSTRING_TO_BINARY does - without the function module, so it runs on ABAP Cloud too. The line length comes from the table: a line of one byte field (x255, SOLIX) or a structure whose first component is one (BAPICONTEN-LINE, x1022). The last line is padded with zero bytes; xstrlen( val ) is the real length. The table is cleared first and stays empty when val is empty.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes |
| `result` | exporting | `STANDARD TABLE` |  | the binary table, any of the two line shapes |

### rtti_check_printable

*Static method.* True if the value can go into a string template - character-like, byte-like or numeric. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | any data object; only its type is looked at, not its content |
| `result` | returning | `abap_bool` |  | abap_true for c, n, d, t, string, x, xstring and the numeric types; abap_false for structures, tables and references |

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

### gzip_compress

*Static method.* DEFLATE (RFC 1951) of bytes, without any header - what CL_ABAP_GZIP writes. The class is released on ABAP Cloud and there on every release down to 7.02. Raises when CL_ABAP_GZIP is missing or fails.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes to compress |
| `result` | returning | `xstring` |  | the raw DEFLATE data, without header and checksum - for a zlib stream see zlib_compress |

### gzip_decompress

*Static method.* The bytes of a DEFLATE stream (RFC 1951, no header). Raises when CL_ABAP_GZIP is missing or cannot decompress the bytes.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | raw DEFLATE data without header and checksum - for a zlib stream see zlib_decompress |
| `result` | returning | `xstring` |  | the decompressed bytes |

### zlib_compress

*Static method.* A zlib stream (RFC 1950): the two header bytes 78 9C, the DEFLATE data and the Adler-32 of the input. This is what a PDF stream with the filter FlateDecode and the IDAT chunks of a PNG hold. Raises when CL_ABAP_GZIP is missing or fails, as gzip_compress does.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes to compress |
| `result` | returning | `xstring` |  | the zlib stream |

### zlib_decompress

*Static method.* The bytes of a zlib stream (RFC 1950). The checksum at its end is not verified. Raises for fewer than 6 bytes, for a header that is no zlib header and for DEFLATE data that cannot be decompressed. A preset dictionary id in the header is skipped, the dictionary itself is not used.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the whole stream: the two header bytes, the DEFLATE data and the four bytes of the checksum |
| `result` | returning | `xstring` |  | the decompressed bytes; empty when the stream holds no data between header and checksum |

### hash_adler32

*Static method.* Adler-32 of bytes, as four bytes in network byte order - the checksum that ends a zlib stream. Plain ABAP. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes; may be empty |
| `result` | returning | `xstring` |  | four bytes; 00000001 for no bytes |

### c_get_codepoints

*Static method.* The Unicode code points of a text, one row per character. A character outside the Basic Multilingual Plane, which a string holds as two UTF-16 code units, is one row. Raises when the system has neither of the two classes that convert a text to UTF-8.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text |
| `result` | returning | `ty_t_codepoint` |  | the code points as numbers (`A` is 65), in the order of the characters; empty for an empty text |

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

### num_round

*Static method.* Rounds a number to a number of decimals (half up by default). Never raises. UP rounds away from zero and DOWN toward zero; HALF_UP and HALF_DOWN decide the tie by the absolute value, so -2.5 gives -3 and -2.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `decfloat34` |  | the number to round |
| `decimals` | importing | `i` | `0` | the decimals to keep; 0 and any negative value round to a whole number |
| `mode` | importing | `clike` | `` `HALF_UP` `` | one of HALF_UP, HALF_DOWN, HALF_EVEN, UP, DOWN, CEILING, FLOOR, upper or lower case; any other name rounds half up |
| `result` | returning | `decfloat34` |  | the rounded number; 0 without a sign when it rounds to zero |

### cur_get_decimals

*Static method.* Number of decimals of a currency. Never raises: 2 for a currency without an entry and for an empty key. The answer of currency_get_decimals - where the table cannot be read, the decimals of its built-in ISO 4217 list.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the currency key, upper or lower case |
| `result` | returning | `i` |  | the decimals of TCURX, of I_Currency on ABAP Cloud; 2 when the currency has no entry |

### cur_amount_to_external

*Static method.* Converts an amount from the internal two-decimal form to the decimals of its currency. Never raises: a currency the system does not list counts as two decimals and leaves the amount unchanged.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `decfloat34` |  | the amount as the database keeps it, with two decimals |
| `currency` | importing | `clike` | optional | the currency key; read for its decimals only when decimals is negative; empty counts as two decimals |
| `decimals` | importing | `i` | `-1` | the decimals of the currency when the caller knows them; negative (default -1) reads them with cur_get_decimals |
| `result` | returning | `decfloat34` |  | val times 10 to the power of (2 - decimals); val unchanged for a currency with two decimals |

### conv_get_text_by_user

*Static method.* A value as the current user reads it: a date or a time in the user's format (DATE = USER, TIME = USER), a number with the user's separators (NUMBER = USER). With a currency the value is an amount as the database keeps it (two decimals, cur_amount_to_external) and is shown with the currency's decimals; with a unit a quantity is shown with the unit's decimals, or without the zeros at its end when the unit is not known. decimals overrides both. A text, or a number of a type that is no number, comes back as it is, and so does a number of more than 31 digits with its decimals. Never raises. With a currency or a unit it reads their decimals from the database (TCURX, else I_CURRENCY; T006, or I_UNITOFMEASURE on ABAP Cloud).

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | a date, a time, a number or a text holding a number; an initial date, an empty text or a text of blanks gives an empty result |
| `currency` | importing | `clike` | optional | the currency key, upper or lower case; a currency the system does not list counts as two decimals |
| `unit` | importing | `clike` | optional | the unit of measure, upper or lower case; only used when no currency is given |
| `decimals` | importing | `i` | `-1` | the decimals to show, at most 14; negative (default -1): by the currency, by the unit, else as the value has |
| `result` | returning | `string` |  | the text; empty for an initial date, for an empty text and for a text of blanks |

### hash_calculate

*Static method.* Hash of a text as hex (SHA-256 by default). Raises HASH_CALCULATION_FAILED for an algorithm the class does not know and where the class is missing.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text, hashed as characters (CALCULATE_HASH_FOR_CHAR) - for the hash of bytes see hash_calculate_raw |
| `algorithm` | importing | `clike` | `` `SHA256` `` | the name as CL_ABAP_MESSAGE_DIGEST knows it - MD5, SHA1, SHA256, ... - upper or lower case |
| `result` | returning | `string` |  | the hash in hex digits |

### hash_calculate_raw

*Static method.* The hash of bytes, as bytes - MD5, SHA1, SHA256, ... as CL_ABAP_MESSAGE_DIGEST knows them; raises HASH_CALCULATION_FAILED. It raises for an algorithm the class does not know and where the class is missing.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes to hash |
| `algorithm` | importing | `clike` | `` `SHA256` `` | the name as CL_ABAP_MESSAGE_DIGEST knows it, upper or lower case |
| `result` | returning | `xstring` |  | the digest as bytes: 16 for MD5, 20 for SHA1, 32 for SHA256 |

### rtti_check_class_impl_intf

*Static method.* True if the class implements the interface. Never raises: abap_false for a name that is not a class - an interface, a data type, nothing - and for a class that cannot be loaded; rtti_get_class_load_error says why. Loads and instantiates nothing; the answer is cached per class and interface.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `class` | importing | `clike` |  | the name of the class, upper or lower case |
| `intf` | importing | `clike` |  | the name of the interface, upper or lower case |
| `result` | returning | `abap_bool` |  | abap_true also for an interface a superclass implements; abap_false for a name that is no class or a class that cannot be loaded |

### rtti_get_class_load_error

*Static method.* The exception that loading a class raises; initial if it loads or does not exist. Never raises: the exception is returned, not raised.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `class` | importing | `clike` |  | the name of the class, upper or lower case |
| `result` | returning | `REF TO cx_root` |  | the exception caught while the class was described; unbound when it describes fine or no type of that name exists |

### rtti_get_ref_type_name

*Static method.* Name of the type a reference variable is typed with. Raises when val is not a reference variable.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  | a reference variable, passed unbound - typed with a class, an interface or a data type (DATA li TYPE REF TO zif_any) |
| `result` | returning | `string` |  | the relative name of the referenced type in upper case, e.g. ZIF_ANY |

### time_get_iso_by_stamp

*Static method.* A UTC time stamp as an ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ` - `0000-00-00T00:00:00Z` for an initial one and for one that is no valid point in time. Statement for statement what ajson's lcl_abap_to_json=&gt;format_timestamp (zabaputil_cl_util_ajs) does, because a caller writes it into a document next to what ajson wrote (abap2UI5's z2ui5_cl_ui5_srv_model=&gt;json_row): the two must not differ in a single character, whatever the platform makes of an odd value. Never raises: the return code of the conversion is not checked.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `timestamp` |  | the UTC time stamp in whole seconds, YYYYMMDDhhmmss |
| `result` | returning | `string` |  | always 20 characters, e.g. 2026-11-23T14:05:09Z |

### time_get_iso_by_stampl

*Static method.* The same for a long time stamp, with its fraction - `YYYY-MM-DDTHH:MM:SS.fZ`, the trailing zeros of the fraction dropped and a single 0 left of an empty one (format_timestampl of ajson). Never raises: the return code of the conversion is not checked.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `timestampl` |  | the UTC time stamp with its seven decimals, e.g. of time_get_timestampl |
| `result` | returning | `string` |  | e.g. 2026-11-23T14:05:09.1234567Z, 2026-11-23T14:05:09.0Z without a fraction, 0000-00-00T00:00:00.0Z for an initial one |

### currency_get_decimals

*Static method.* The decimals of a currency: TCURX on premise, I_Currency on ABAP Cloud - 2 for one the system does not list (SAP's rule: a currency without an entry has two). Never raises. Where the table cannot be read the decimals come from a built-in ISO 4217 list: 0 for JPY, KRW and the like, 3 for BHD, KWD and the like, else 2.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `currency` | importing | `clike` |  | the currency key, upper or lower case; an empty key gives 2 |
| `result` | returning | `i` |  | the decimals; 2 when the currency has no entry |

### unit_get_decimals

*Static method.* The decimals a unit of measure is shown with: T006-DECAN on premise, I_UnitOfMeasure on ABAP Cloud - -1 for a unit the system does not list, or that cannot be read. Never raises.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `unit` | importing | `clike` |  | the internal unit key, upper or lower case; an empty key gives -1 |
| `result` | returning | `i` |  | the decimals for display; -1 when the unit is not known |

:::

<!-- generated:end -->
