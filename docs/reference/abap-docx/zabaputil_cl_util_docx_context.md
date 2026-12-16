# zabaputil_cl_util_docx_context

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-docx](/abap-docx/) at `984d966` - source: [zabaputil_cl_util_docx_context.clas.abap](https://github.com/abap-documents/abap-docx/blob/984d966cb83aee9d3547bc0fe4658b1443a2a974/src/zabaputil_cl_util_docx_context.clas.abap)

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
| [`time_get_timestampl`](#time-get-timestampl) | Current UTC timestamp, long form |
| [`time_subtract_seconds`](#time-subtract-seconds) | Subtracts seconds from a timestamp. |
| [`c_trim`](#c-trim) | Removes leading and trailing blanks and tabs - line breaks stay |
| [`rtti_get_t_attri_by_oref`](#rtti-get-t-attri-by-oref) | All attributes of an object, public or not, with their type descriptions. |
| [`rtti_get_t_attri_by_any`](#rtti-get-t-attri-by-any) | Components of a structure, a table line or a reference to one, includes resolved. |
| [`rtti_get_type_kind`](#rtti-get-type-kind) | Type kind of a data object (cl_abap_typedescr=&gt;typekind_*) |
| [`rtti_check_clike`](#rtti-check-clike) | True if the data object is character-like |
| [`rtti_check_typekind_number`](#rtti-check-typekind-number) | whether a type kind is a number: i, int1, int2, int8, p, f, decfloat16, decfloat34 - the one list the number checks share. |
| [`time_add_seconds`](#time-add-seconds) | Adds seconds to a timestamp. |
| [`conv_string_to_date`](#conv-string-to-date) | Parses a date given as text in the format named (default YYYY-MM-DD). |
| [`check_is_date_valid`](#check-is-date-valid) | True if the text is a date of the calendar in the format named. |
| [`check_abap_cloud`](#check-abap-cloud) | True if the system is ABAP Cloud - decided once by whether the classic DDIC can be described. |
| [`sy_get`](#sy-get) | Date, time, user, system id and release of the current session. |
| [`uuid_get_c32`](#uuid-get-c32) | Creates a UUID, 32 characters (cl_system_uuid, then GUID_CREATE). |
| [`conv_decode_x_base64`](#conv-decode-x-base64) | Decodes base64 text to binary. |
| [`conv_get_string_by_xstring`](#conv-get-string-by-xstring) | Converts UTF-8 binary to text. |
| [`conv_get_xstring_by_string`](#conv-get-xstring-by-string) | Converts text to UTF-8 binary. |
| [`rtti_check_printable`](#rtti-check-printable) | True if the value can go into a string template - character-like, hex or numeric. |
| [`error_get_source_position`](#error-get-source-position) | Program, include and line where an exception was raised. |
| [`error_get_attributes`](#error-get-attributes) | Public attributes of an exception object as name / value rows. |
| [`msg_get_type_rank`](#msg-get-type-rank) | The rank of a message type, the worse the higher: E, A and X 4, W 3, S 2, I 1, anything else 0 |
| [`msg_map`](#msg-map) | Sets one message component (id, no, type, text, v1..4, ...) by its name in a ty_s_msg message. |
| [`zip_pack`](#zip-pack) | Packs files (name, content) into a ZIP archive. |
| [`zip_unpack`](#zip-unpack) | Unpacks a ZIP archive into files (name, content). |
| [`c_escape_html`](#c-escape-html) | Escapes a text for HTML. |
| [`c_escape_xml`](#c-escape-xml) | Escape a text for an XML attribute value: `&amp;`, `&lt;`, `&gt;`, `"` as entities, LF, CR and TAB as character references (attribute-value normalization would turn them into blanks), and the control characters XML 1.0 forbids outright dropped. |
| [`c_unescape_xml`](#c-unescape-xml) | The text of an XML text node or attribute value with its references resolved: the five named entities (&amp;lt; &amp;gt; &amp;amp; &amp;quot; &amp;apos;) and every character reference, decimal (&amp;#10;) or hex (&amp;#xA;) - the counterpart of c_escape_xml. |
| [`num_round`](#num-round) | Rounds a number to a number of decimals (half up by default). |
| [`cur_get_decimals`](#cur-get-decimals) | Number of decimals of a currency. |
| [`cur_amount_to_external`](#cur-amount-to-external) | Converts an amount from the internal two-decimal form to the decimals of its currency. |
| [`conv_get_text_by_user`](#conv-get-text-by-user) | A value as the current user reads it: a date or a time in the user's format (DATE = USER, TIME = USER), a number with the user's separators (NUMBER = USER). |
| [`time_get_iso_by_stamp`](#time-get-iso-by-stamp) | A UTC time stamp as an ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ` - `0000-00-00T00:00:00Z` for an initial one and for one that is no valid point in time. |
| [`currency_get_decimals`](#currency-get-decimals) | The decimals of a currency: TCURX on premise, I_Currency on ABAP Cloud - 2 for one the system does not list (SAP's rule: a currency without an entry has two). |
| [`unit_get_decimals`](#unit-get-decimals) | The decimals a unit of measure is shown with: T006-DECAN on premise, I_UnitOfMeasure on ABAP Cloud - -1 for a unit the system does not list, or that cannot be read. |
| [`time_get_stampl_by_iso`](#time-get-stampl-by-iso) | The UTC time stamp of a point in time in RFC 3339 / ISO 8601 form: 2026-03-29T14:05:09Z, 2026-03-29T16:05:09.25+02:00. |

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

### time_get_timestampl

*Static method.* Current UTC timestamp, long form

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `timestampl` |  | the current moment in UTC, as YYYYMMDDhhmmss with seven decimals |

### time_subtract_seconds

*Static method.* Subtracts seconds from a timestamp. Raises for a time stamp that is no valid point in time.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!time TYPE timestampl` | importing |  |  |  |
| `!seconds TYPE i` | importing |  |  |  |
| `result` | returning | `timestampl` |  | the time stamp that many seconds earlier |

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

### time_add_seconds

*Static method.* Adds seconds to a timestamp. Raises for a time stamp that is no valid point in time.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!time TYPE timestampl` | importing |  |  |  |
| `!seconds TYPE i` | importing |  |  |  |
| `result` | returning | `timestampl` |  | the time stamp that many seconds later |

### conv_string_to_date

*Static method.* Parses a date given as text in the format named (default YYYY-MM-DD). Never raises. The result is not checked for a date that exists: day 31 of month 02 comes back as it was written.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the date as text; with separators it is read part by part (5.3.2024), a time behind it is ignored |
| `format` | importing | `clike` | `` `YYYY-MM-DD` `` | the letters Y, M and D in upper case give the order and the lengths (YYYY, MM or M, DD or D - one letter reads one or two digits of a part); every other character is ignored |
| `result` | returning | `d` |  | initial when the text has fewer digits than the format or a part longer than the format allows, and for a format without a year of four digits, a month and a day |

### check_is_date_valid

*Static method.* True if the text is a date of the calendar in the format named. Never raises: whatever cannot be read as a date in this format is abap_false.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the date as text; with separators a day or a month may have one digit (`5.3.2024`), digits in one run are as many as the format has letters |
| `format` | importing | `clike` | `` `YYYY-MM-DD` `` | the pattern of Y, M and D in upper case, e.g. `DD.MM.YYYY` or `YYYYMMDD`; any other character is a separator |
| `result` | returning | `abap_bool` |  | abap_false for a day or a month the calendar does not have (30 February), for the year 0 and for a text that is no date |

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

### zip_pack

*Static method.* Packs files (name, content) into a ZIP archive. Raises when CL_ABAP_ZIP is missing or cannot build the archive.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!files TYPE ty_t_zip_file` | importing |  |  |  |
| `result` | returning | `xstring` |  | the bytes of the archive |

### zip_unpack

*Static method.* Unpacks a ZIP archive into files (name, content). Raises ZIP_PARSE_ERROR for data that does not start with PK, for a broken archive and when one file cannot be unpacked - then no file comes back at all.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `!val TYPE xstring` | importing |  |  |  |
| `result` | returning | `ty_t_zip_file` |  | one row per file with name and content; empty for an archive without files |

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

### c_unescape_xml

*Static method.* The text of an XML text node or attribute value with its references resolved: the five named entities (&amp;lt; &amp;gt; &amp;amp; &amp;quot; &amp;apos;) and every character reference, decimal (&amp;#10;) or hex (&amp;#xA;) - the counterpart of c_escape_xml. One pass from left to right, so an escaped reference stays what it was (`&amp;amp;lt;` is `&amp;lt;`). A reference it does not know, or one that names no character XML allows, stays as it is written. Never raises: on a system without a codepage API a character reference stays as it is written, the five named entities are resolved all the same.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the escaped text; the names of the entities count in lower case only, the x of a hex reference in either case |
| `result` | returning | `string` |  | val as it is when it holds no reference |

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

### time_get_iso_by_stamp

*Static method.* A UTC time stamp as an ISO 8601 instant, `YYYY-MM-DDTHH:MM:SSZ` - `0000-00-00T00:00:00Z` for an initial one and for one that is no valid point in time. Statement for statement what z2ui5_cl_ajson's lcl_abap_to_json=&gt;format_timestamp does, because a caller writes it into a document next to what ajson wrote (z2ui5_cl_ui5_srv_model=&gt;json_row): the two must not differ in a single character, whatever the platform makes of an odd value. Never raises: the return code of the conversion is not checked.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `timestamp` |  | the UTC time stamp in whole seconds, YYYYMMDDhhmmss |
| `result` | returning | `string` |  | always 20 characters, e.g. 2026-11-23T14:05:09Z |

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

### time_get_stampl_by_iso

*Static method.* The UTC time stamp of a point in time in RFC 3339 / ISO 8601 form: 2026-03-29T14:05:09Z, 2026-03-29T16:05:09.25+02:00. Raises for a text of another form, for a date or time that does not exist and for a text without zone - Z or an offset - because the point in time is not known without one.

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `clike` |  | the text; T or a blank between date and time, z for Z, an offset as +hh:mm, +hhmm or +hh, a fraction of up to seven digits (more are cut) |
| `result` | returning | `timestampl` |  | the time stamp in UTC, the fraction kept |

:::

<!-- generated:end -->
