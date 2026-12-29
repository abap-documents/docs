# zabapdoc_cl_adoc_label_ctx

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-label](/abap-label/) at `8b3ee05` - source: [zabapdoc_cl_adoc_label_ctx.clas.abap](https://github.com/abap-documents/abap-label/blob/8b3ee05164f7d61a8b970243984d95bfeeb9045c/src/zabapdoc_cl_adoc_label_ctx.clas.abap)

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
| [`time_get_timestampl`](#time-get-timestampl) | Current UTC timestamp, long form |
| [`c_trim`](#c-trim) | Removes leading and trailing blanks and tabs - line breaks stay |
| [`rtti_get_t_attri_by_oref`](#rtti-get-t-attri-by-oref) | All attributes of an object, public or not, with their type descriptions. |
| [`rtti_get_t_attri_by_any`](#rtti-get-t-attri-by-any) | Components of a structure, a table line or a reference to one, includes resolved. |
| [`rtti_get_type_kind`](#rtti-get-type-kind) | Type kind of a data object (cl_abap_typedescr=&gt;typekind_*) |
| [`rtti_check_clike`](#rtti-check-clike) | True if the data object is character-like |
| [`rtti_check_typekind_number`](#rtti-check-typekind-number) | whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. |
| [`c_truncate`](#c-truncate) | Cuts a text to a maximum length and ends it with an ellipsis |
| [`barcode_gs1_parse`](#barcode-gs1-parse) | Splits a GS1 barcode into its element strings. |
| [`barcode_gs1_build`](#barcode-gs1-build) | Builds a GS1 element string from AI/value pairs - the inverse of barcode_gs1_parse. |
| [`barcode_gs1_calc_check_digit`](#barcode-gs1-calc-check-digit) | The GS1 check digit (modulo 10, weights 3-1 from the right) for the digits of a GTIN-8/12/13/14, GLN, SSCC etc. |
| [`check_is_gs1_check_digit`](#check-is-gs1-check-digit) | abap_true if the last digit of val is the correct GS1 check digit. |
| [`sy_get`](#sy-get) | Date, time, user, system id and release of the current session. |
| [`uuid_get_c32`](#uuid-get-c32) | Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE). |
| [`conv_get_string_by_xstring`](#conv-get-string-by-xstring) | Converts UTF-8 binary to text. |
| [`conv_get_xstring_by_string`](#conv-get-xstring-by-string) | Converts text to UTF-8 binary. |
| [`rtti_check_printable`](#rtti-check-printable) | True if the value can go into a string template - character-like, byte-like or numeric. |
| [`error_get_source_position`](#error-get-source-position) | Program, include and line where an exception was raised. |
| [`error_get_attributes`](#error-get-attributes) | Public attributes of an exception object as name / value rows. |
| [`msg_get_type_rank`](#msg-get-type-rank) | The rank of a message type, the worse the higher: E, A and X 4, W 3, S 2, I 1, anything else 0 |
| [`msg_map`](#msg-map) | Sets one message component (id, no, type, text, v1..4, ...) by its name in a ty_s_msg message. |
| [`c_get_codepoints`](#c-get-codepoints) | The Unicode code points of a text, one row per character. |
| [`c_escape_html`](#c-escape-html) | Escapes a text for HTML. |
| [`c_escape_xml`](#c-escape-xml) | Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. |
| [`time_get_iso_by_stamp`](#time-get-iso-by-stamp) | A UTC time stamp as an ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ` - `0000-00-00T00:00:00Z` for an initial one and for one that is no valid point in time. |
| [`time_get_iso_by_stampl`](#time-get-iso-by-stampl) | The same for a long time stamp, with its fraction - `YYYY-MM-DDTHH:MM:SS.fZ`, the trailing zeros of the fraction dropped and a single 0 left of an empty one (format_timestampl of ajson). |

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

### time_get_timestampl

*Static method.* Current UTC timestamp, long form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestampl` |  | the current moment in UTC, as YYYYMMDDhhmmss with seven decimals |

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

### c_truncate

*Static method.* Cuts a text to a maximum length and ends it with an ellipsis

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text; one of at most max characters comes back unchanged |
| `max` | importing | `i` |  | the length of the result in characters, the ellipsis included; 0 or less gives an empty text |
| `ellipsis` | importing | `string` | `` `...` `` | put at the end of a text that was cut; left out when max is not longer than the ellipsis itself |
| `result` | returning | `string` |  | never longer than max |

### barcode_gs1_parse

*Static method.* Splits a GS1 barcode into its element strings. Accepts the raw scanner output (optional symbology identifier such as `]C1`/`]d2`/`]Q3`, variable-length fields terminated by the group separator GS, ASCII 29) and the human-readable form `(01)09506000134352(10)ABC123`. Raises zabapdoc_cx_adoc_label_error for an unknown AI, a field that is too short or too long, non-digits in a numeric field, an invalid date or (check_digit = abap_true) a wrong check digit in a GS1 key (SSCC, GTIN, GLN, GSIN, GSRN, GDTI, GCN, GRAI, ITIP). Also raises for an AI without a value and, in the form with brackets, for a missing closing bracket. A date with day 00 comes back as the last day of its month.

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

:::

<!-- generated:end -->
