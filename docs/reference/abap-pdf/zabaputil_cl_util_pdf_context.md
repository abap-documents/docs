# zabaputil_cl_util_pdf_context

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `5a9dc00` - source: [zabaputil_cl_util_pdf_context.clas.abap](https://github.com/abap-documents/abap-pdf/blob/5a9dc00534174ccafc2680fd6cda1fb28292e3dc/src/zabaputil_cl_util_pdf_context.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`class_constructor`](#class-constructor) |  |
| [`ui5_get_msg_type`](#ui5-get-msg-type) | Maps a SAP message type (E, A, X, W, S, I) to the UI5 message type |
| [`ui5_msg_box_format`](#ui5-msg-box-format) | Renders messages of any kind as type, title and text of a message box; skip if none is a message |
| [`ui5_data_box_format`](#ui5-data-box-format) | Everything a message box can be built from that is NOT a message. |
| [`msg_get_t`](#msg-get-t) | Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table |
| [`rtti_get_t_attri_by_include`](#rtti-get-t-attri-by-include) | Components of an included structure, includes resolved recursively |
| [`expand_components`](#expand-components) | Resolves the includes of a component table recursively, at most 16 levels deep |
| [`unassign_data`](#unassign-data) | Dereferences a data reference to its value; initial if the reference is not bound |
| [`rtti_get_classname_by_ref`](#rtti-get-classname-by-ref) | Class name of an object reference |
| [`x_raise`](#x-raise) | Raises zabaputil_cx_util_pdf_error with the given text |
| [`time_get_timestampl`](#time-get-timestampl) | Current UTC timestamp, long form |
| [`time_get_timestamp`](#time-get-timestamp) | The current time stamp in whole seconds, as GET TIME STAMP fills a TIMESTAMP: truncated. |
| [`c_trim`](#c-trim) | Removes leading and trailing whitespace including tabs and line breaks |
| [`rtti_get_t_attri_by_oref`](#rtti-get-t-attri-by-oref) | Public attributes of an object with their type descriptions |
| [`rtti_get_t_attri_by_any`](#rtti-get-t-attri-by-any) | Components of a structure, a table line or a reference to one, includes resolved |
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
| [`check_is_gs1_check_digit`](#check-is-gs1-check-digit) | abap_true if the last digit of val is the correct GS1 check digit |
| [`conv_get_xstring_by_bintab`](#conv-get-xstring-by-bintab) | The bytes of a binary table (SOLIX, BAPICONTEN, W3MIME, TLINE holding raw bytes, ...) as one xstring - the inverse of conv_get_bintab_by_xstring. |
| [`check_abap_cloud`](#check-abap-cloud) | True if the system is ABAP Cloud - decided once by whether the classic DDIC can be described |
| [`sy_get`](#sy-get) | Date, time, user, system id and release of the current session |
| [`uuid_get_c32`](#uuid-get-c32) | Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE) |
| [`conv_decode_x_base64`](#conv-decode-x-base64) | Decodes base64 text to binary |
| [`conv_encode_x_base64`](#conv-encode-x-base64) | Encodes binary as base64 text |
| [`conv_get_string_by_xstring`](#conv-get-string-by-xstring) | Converts UTF-8 binary to text |
| [`conv_get_xstring_by_string`](#conv-get-xstring-by-string) | Converts text to UTF-8 binary |
| [`conv_get_bintab_by_xstring`](#conv-get-bintab-by-xstring) | Cut an XSTRING into the lines of a binary table, as SCMS_XSTRING_TO_BINARY does - without the function module, so it runs on ABAP Cloud too. |
| [`rtti_check_printable`](#rtti-check-printable) | True if the value can go into a string template - character-like, hex or numeric |
| [`error_get_source_position`](#error-get-source-position) | Program, include and line where an exception was raised |
| [`error_get_attributes`](#error-get-attributes) | Public attributes of an exception object as name / value rows |
| [`msg_map`](#msg-map) | Sets one message component (id, no, type, text, v1..4, ...) by its name in any message structure |
| [`gzip_compress`](#gzip-compress) | DEFLATE (RFC 1951) of bytes, without any header - what CL_ABAP_GZIP writes. |
| [`gzip_decompress`](#gzip-decompress) | The bytes of a DEFLATE stream (RFC 1951, no header) |
| [`zlib_compress`](#zlib-compress) | A zlib stream (RFC 1950): the two header bytes 78 9C, the DEFLATE data and the Adler-32 of the input. |
| [`zlib_decompress`](#zlib-decompress) | The bytes of a zlib stream (RFC 1950). |
| [`hash_adler32`](#hash-adler32) | Adler-32 of bytes, as four bytes in network byte order - the checksum that ends a zlib stream. |
| [`c_get_codepoints`](#c-get-codepoints) | The Unicode code points of a text, one row per character. |
| [`c_escape_html`](#c-escape-html) | Escapes a text for HTML |
| [`c_escape_xml`](#c-escape-xml) | Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. |
| [`num_round`](#num-round) | Rounds a number to a number of decimals (half up by default) |
| [`cur_get_decimals`](#cur-get-decimals) | Number of decimals of a currency |
| [`cur_amount_to_external`](#cur-amount-to-external) | Converts an amount from the internal two-decimal form to the decimals of its currency |
| [`conv_get_text_by_user`](#conv-get-text-by-user) | A value as the current user reads it: a date or a time in the user's format (DATE = USER, TIME = USER), a number with the user's separators (NUMBER = USER). |
| [`hash_calculate`](#hash-calculate) | Hash of a text as hex (SHA-256 by default) |
| [`hash_calculate_raw`](#hash-calculate-raw) | The hash of bytes, as bytes - MD5, SHA1, SHA256, ... |
| [`rtti_check_class_impl_intf`](#rtti-check-class-impl-intf) | True if the class implements the interface |
| [`rtti_get_class_load_error`](#rtti-get-class-load-error) | The exception that loading a class raises; initial if it loads or does not exist |
| [`rtti_get_ref_type_name`](#rtti-get-ref-type-name) | Name of the type a data reference is typed with |
| [`unit_get_decimals`](#unit-get-decimals) | The decimals a unit of measure is shown with: T006-DECAN on premise, I_UnitOfMeasure on ABAP Cloud - -1 for a unit the system does not list, or that cannot be read. |

### class_constructor

*Static method.*

### ui5_get_msg_type

*Static method.* Maps a SAP message type (E, A, X, W, S, I) to the UI5 message type

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### ui5_msg_box_format

*Static method.* Renders messages of any kind as type, title and text of a message box; skip if none is a message

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `ty_s_msg_box` |  |  |

### ui5_data_box_format

*Static method.* Everything a message box can be built from that is NOT a message. ui5_msg_box_format( ) is asked first and answers `skip` when nothing it was handed is a message - this is what runs then, so that a box the caller asked for always has something to show: a character value (its own text, markup moved into the details), a number, a table, a nested structure or tree, an object, a data reference. `text` gets a one-line headline, `details` the data itself rendered as HTML. Complex data that is initial answers `skip` - a call over an empty table stays as silent as it is over an empty message table.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `ty_s_msg_box` |  |  |

### msg_get_t

*Static method.* Reads the messages out of any data (exception, BAPIRET, SYMSG, BAL, T100, tables of them) as one table

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE any` | importing |  |  |  |
| `!val2 TYPE any` | importing |  | optional |  |
| `result` | returning | `ty_t_msg` |  |  |

### rtti_get_t_attri_by_include

*Static method.* Components of an included structure, includes resolved recursively

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!type TYPE REF TO cl_abap_datadescr` | importing |  |  |  |
| `depth` | importing | `i` | `0` |  |
| `result` | returning | `abap_component_tab` |  |  |

### expand_components

*Static method.* Resolves the includes of a component table recursively, at most 16 levels deep

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `abap_component_tab` |  |  |
| `depth` | importing | `i` | `0` |  |
| `result` | returning | `abap_component_tab` |  |  |

### unassign_data

*Static method.* Dereferences a data reference to its value; initial if the reference is not bound

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `REF TO data` |  |  |

### rtti_get_classname_by_ref

*Static method.* Class name of an object reference

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO object` |  |  |
| `result` | returning | `string` |  |  |

### x_raise

*Static method.* Raises zabaputil_cx_util_pdf_error with the given text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `v` | importing | `clike` | `` `CX_SY_SUBRC` `` |  |

### time_get_timestampl

*Static method.* Current UTC timestamp, long form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestampl` |  |  |

### time_get_timestamp

*Static method.* The current time stamp in whole seconds, as GET TIME STAMP fills a TIMESTAMP: truncated. time_get_timestampl assigned to a TIMESTAMP field rounds instead, and can land a second in the future.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestamp` |  |  |

### c_trim

*Static method.* Removes leading and trailing whitespace including tabs and line breaks

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `string` |  |  |

### rtti_get_t_attri_by_oref

*Static method.* Public attributes of an object with their type descriptions

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `abap_attrdescr_tab` |  |  |

### rtti_get_t_attri_by_any

*Static method.* Components of a structure, a table line or a reference to one, includes resolved

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `cl_abap_structdescr=>component_table` |  |  |

### rtti_get_t_type_node_by_name

*Static method.* A type of the dictionary - a data element, a structure, a table type - or of a class (ZCL_X=&gt;TY_S_ROW) as nodes. The components of an include are components of the structure; a reference is left out. Empty where the system has no such data type, as a runtime without a dictionary has none

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the name of the type |
| `depth` | importing | `i` | `4` | the levels of structures and tables read below the type itself |
| `result` | returning | `ty_t_type_node` |  |  |

### rtti_create_data_by_nodes

*Static method.* Data of a type given as nodes, as rtti_get_t_type_node_by_name reads them or a caller builds them: a structure of its components, a table of its row, an elementary type of its type, length and decimals - a type without a length gets the default of the language, P 8 with its decimals. A structure without a component, a D the system does not know and an elementary type it cannot create are a STRING. Unbound without a node of parent 0

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `ty_t_type_node` |  |  |
| `result` | returning | `REF TO data` |  |  |

### rtti_get_type_kind

*Static method.* Type kind of a data object (cl_abap_typedescr=&gt;typekind_*)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `string` |  |  |

### rtti_check_clike

*Static method.* True if the data object is character-like

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `abap_bool` |  |  |

### rtti_check_typekind_number

*Static method.* whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. int8 by its value `8`, a constant lower releases do not have. Public for a caller that holds the type kind of a component, not its value

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `abap_bool` |  |  |

### c_pad_left

*Static method.* Fills a text on the left up to a length (default pad character 0)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `len` | importing | `i` |  |  |
| `pad` | importing | `c` | `'0'` |  |
| `result` | returning | `string` |  |  |

### c_pad_right

*Static method.* Fills a text on the right up to a length

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `len` | importing | `i` |  |  |
| `pad` | importing | `c` | `' '` |  |
| `result` | returning | `string` |  |  |

### c_truncate

*Static method.* Cuts a text to a maximum length and ends it with an ellipsis

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `max` | importing | `i` |  |  |
| `ellipsis` | importing | `string` | `` `...` `` |  |
| `result` | returning | `string` |  |  |

### barcode_gs1_parse

*Static method.* Splits a GS1 barcode into its element strings. Accepts the raw scanner output (optional symbology identifier such as `]C1`/`]d2`/`]Q3`, variable-length fields terminated by the group separator GS, ASCII 29) and the human-readable form `(01)09506000134352(10)ABC123`. Raises zabaputil_cx_util_pdf_error for an unknown AI, a field that is too short or too long, non-digits in a numeric field, an invalid date or (check_digit = abap_true) a wrong check digit in SSCC, GTIN and GLN.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `separator` | importing | `clike` | optional | additional group separator a scanner sends instead of GS, e.g. `\|` or `~` |
| `check_digit` | importing | `abap_bool` | `abap_true` |  |
| `ref_date` | importing | `d` | optional | reference date for the century of YYMMDD dates (GS1 sliding window), default today |
| `result` | returning | `ty_t_gs1` |  |  |

### barcode_gs1_build

*Static method.* Builds a GS1 element string from AI/value pairs - the inverse of barcode_gs1_parse. A group separator is inserted after every variable-length field that is followed by another field.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `t_gs1` | importing | `ty_t_gs1` |  |  |
| `separator` | importing | `clike` | optional | separator instead of GS (ASCII 29) |
| `human_readable` | importing | `abap_bool` | `abap_false` | abap_true: `(01)...(10)...` for the label text |
| `check_digit` | importing | `abap_bool` | `abap_false` | abap_true: the value of a GS1 key that ends with a check digit (SSCC, GTIN, GLN, GSRN), given as its digits one short, gets the check digit; a value of the full length stays as it is |
| `result` | returning | `string` |  |  |

### barcode_gs1_calc_check_digit

*Static method.* The GS1 check digit (modulo 10, weights 3-1 from the right) for the digits of a GTIN-8/12/13/14, GLN, SSCC etc. without the check digit.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### check_is_gs1_check_digit

*Static method.* abap_true if the last digit of val is the correct GS1 check digit

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `abap_bool` |  |  |

### conv_get_xstring_by_bintab

*Static method.* The bytes of a binary table (SOLIX, BAPICONTEN, W3MIME, TLINE holding raw bytes, ...) as one xstring - the inverse of conv_get_bintab_by_xstring.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `STANDARD TABLE` |  |  |
| `length` | importing | `i` | optional | number of bytes to keep, default all lines in full |
| `result` | returning | `xstring` |  |  |

### check_abap_cloud

*Static method.* True if the system is ABAP Cloud - decided once by whether the classic DDIC can be described

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `abap_bool` |  |  |

### sy_get

*Static method.* Date, time, user, system id and release of the current session

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `ty_s_sy` |  |  |

### uuid_get_c32

*Static method.* Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### conv_decode_x_base64

*Static method.* Decodes base64 text to binary

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `xstring` |  |  |

### conv_encode_x_base64

*Static method.* Encodes binary as base64 text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `string` |  |  |

### conv_get_string_by_xstring

*Static method.* Converts UTF-8 binary to text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `string` |  |  |

### conv_get_xstring_by_string

*Static method.* Converts text to UTF-8 binary

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `xstring` |  |  |

### conv_get_bintab_by_xstring

*Static method.* Cut an XSTRING into the lines of a binary table, as SCMS_XSTRING_TO_BINARY does - without the function module, so it runs on ABAP Cloud too. The line length comes from the table: a line of one byte field (x255, SOLIX) or a structure whose first component is one (BAPICONTEN-LINE, x1022). The last line is padded with zero bytes; xstrlen( val ) is the real length.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  | the bytes |
| `result` | exporting | `STANDARD TABLE` |  | the binary table, any of the two line shapes |

### rtti_check_printable

*Static method.* True if the value can go into a string template - character-like, hex or numeric

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `abap_bool` |  |  |

### error_get_source_position

*Static method.* Program, include and line where an exception was raised

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO cx_root` |  |  |
| `result` | returning | `string` |  |  |

### error_get_attributes

*Static method.* Public attributes of an exception object as name / value rows

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `REF TO cx_root` |  |  |
| `result` | returning | `ty_t_name_value` |  |  |

### msg_map

*Static method.* Sets one message component (id, no, type, text, v1..4, ...) by its name in any message structure

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `name` | importing | `clike` |  |  |
| `val` | importing | `data` |  |  |
| `msg` | importing | `ty_s_msg` |  |  |
| `result` | returning | `ty_s_msg` |  |  |

### gzip_compress

*Static method.* DEFLATE (RFC 1951) of bytes, without any header - what CL_ABAP_GZIP writes. The class is released on ABAP Cloud and there on every release down to 7.02

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### gzip_decompress

*Static method.* The bytes of a DEFLATE stream (RFC 1951, no header)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### zlib_compress

*Static method.* A zlib stream (RFC 1950): the two header bytes 78 9C, the DEFLATE data and the Adler-32 of the input. This is what a PDF stream with the filter FlateDecode and the IDAT chunks of a PNG hold

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### zlib_decompress

*Static method.* The bytes of a zlib stream (RFC 1950). The checksum at its end is not verified

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### hash_adler32

*Static method.* Adler-32 of bytes, as four bytes in network byte order - the checksum that ends a zlib stream. Plain ABAP

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### c_get_codepoints

*Static method.* The Unicode code points of a text, one row per character. A character outside the Basic Multilingual Plane, which a string holds as two UTF-16 code units, is one row

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `ty_t_codepoint` |  |  |

### c_escape_html

*Static method.* Escapes a text for HTML

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### c_escape_xml

*Static method.* Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. Degrades when the codepage API is missing - see the method.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `string` |  |  |

### num_round

*Static method.* Rounds a number to a number of decimals (half up by default)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `decfloat34` |  |  |
| `decimals` | importing | `i` | `0` |  |
| `mode` | importing | `clike` | `` `HALF_UP` `` |  |
| `result` | returning | `decfloat34` |  |  |

### cur_get_decimals

*Static method.* Number of decimals of a currency

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `result` | returning | `i` |  |  |

### cur_amount_to_external

*Static method.* Converts an amount from the internal two-decimal form to the decimals of its currency

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `decfloat34` |  |  |
| `currency` | importing | `clike` | optional |  |
| `decimals` | importing | `i` | `-1` |  |
| `result` | returning | `decfloat34` |  |  |

### conv_get_text_by_user

*Static method.* A value as the current user reads it: a date or a time in the user's format (DATE = USER, TIME = USER), a number with the user's separators (NUMBER = USER). With a currency the value is an amount as the database keeps it (two decimals, cur_amount_to_external) and is shown with the currency's decimals; with a unit a quantity is shown with the unit's decimals, or without the zeros at its end when the unit is not known. decimals overrides both. A text, or a number of a type that is no number, comes back as it is.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `currency` | importing | `clike` | optional |  |
| `unit` | importing | `clike` | optional |  |
| `decimals` | importing | `i` | `-1` |  |
| `result` | returning | `string` |  |  |

### hash_calculate

*Static method.* Hash of a text as hex (SHA-256 by default)

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  |  |
| `algorithm` | importing | `clike` | `` `SHA256` `` |  |
| `result` | returning | `string` |  |  |

### hash_calculate_raw

*Static method.* The hash of bytes, as bytes - MD5, SHA1, SHA256, ... as CL_ABAP_MESSAGE_DIGEST knows them; raises HASH_CALCULATION_FAILED

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `xstring` |  |  |
| `algorithm` | importing | `clike` | `` `SHA256` `` |  |
| `result` | returning | `xstring` |  |  |

### rtti_check_class_impl_intf

*Static method.* True if the class implements the interface

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `class` | importing | `clike` |  |  |
| `intf` | importing | `clike` |  |  |
| `result` | returning | `abap_bool` |  |  |

### rtti_get_class_load_error

*Static method.* The exception that loading a class raises; initial if it loads or does not exist

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `class` | importing | `clike` |  |  |
| `result` | returning | `REF TO cx_root` |  |  |

### rtti_get_ref_type_name

*Static method.* Name of the type a data reference is typed with

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `any` |  |  |
| `result` | returning | `string` |  |  |

### unit_get_decimals

*Static method.* The decimals a unit of measure is shown with: T006-DECAN on premise, I_UnitOfMeasure on ABAP Cloud - -1 for a unit the system does not list, or that cannot be read.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `unit` | importing | `clike` |  |  |
| `result` | returning | `i` |  |  |

:::

<!-- generated:end -->
