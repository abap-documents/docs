# zabapdoc_cl_adoc_pdf_crypt

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Class of [abap-pdf](/abap-pdf/) at `2da8e22` - source: [zabapdoc_cl_adoc_pdf_crypt.clas.abap](https://github.com/abap-documents/abap-pdf/blob/2da8e22a8ec6964c1a43de7bfcec461f817df61f/src/zabapdoc_cl_adoc_pdf_crypt.clas.abap)

## Methods

| Method | |
| --- | --- |
| [`constructor`](#constructor) |  |
| [`dict`](#dict) | The encryption dictionary |
| [`encrypt`](#encrypt) | The bytes of a string or a stream of an object, encrypted: a random initialisation vector of 16 bytes, then the AES-128-CBC text |
| [`encrypt_strings`](#encrypt-strings) | A dictionary or an array with its strings encrypted, as hex strings |
| [`rc4`](#rc4) | RC4 of bytes with a key - encrypting and decrypting are the same |
| [`aes_block`](#aes-block) | AES-128 of one block of 16 bytes |
| [`aes_cbc`](#aes-cbc) | AES-128 in CBC mode with PKCS#5 padding |
| [`literal_bytes`](#literal-bytes) | The bytes of a literal string as PDF writes it, without the brackets |

### constructor

*Instance method.*

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `user` | importing | `clike` | optional | the password that opens the file; empty for none |
| `owner` | importing | `clike` |  | the password that lifts the permissions |
| `permissions` | importing | `i` |  | the sum of cs_permission for what is allowed |
| `id` | importing | `clike` |  | the identifier of the file, 32 hex digits |

### dict

*Instance method.* The encryption dictionary

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `result` | returning | `string` |  |  |

### encrypt

*Instance method.* The bytes of a string or a stream of an object, encrypted: a random initialisation vector of 16 bytes, then the AES-128-CBC text

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `num` | importing | `i` |  |  |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### encrypt_strings

*Instance method.* A dictionary or an array with its strings encrypted, as hex strings

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `num` | importing | `i` |  |  |
| `val` | importing | `string` |  |  |
| `result` | returning | `string` |  |  |

### rc4

*Static method.* RC4 of bytes with a key - encrypting and decrypting are the same

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `key` | importing | `xstring` |  |  |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### aes_block

*Static method.* AES-128 of one block of 16 bytes

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `key` | importing | `xstring` |  |  |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### aes_cbc

*Static method.* AES-128 in CBC mode with PKCS#5 padding

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `key` | importing | `xstring` |  |  |
| `iv` | importing | `xstring` |  |  |
| `val` | importing | `xstring` |  |  |
| `result` | returning | `xstring` |  |  |

### literal_bytes

*Static method.* The bytes of a literal string as PDF writes it, without the brackets

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `val` | importing | `string` |  |  |
| `result` | returning | `xstring` |  |  |

:::

<!-- generated:end -->
