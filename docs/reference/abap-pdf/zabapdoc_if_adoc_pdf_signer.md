# zabapdoc_if_adoc_pdf_signer

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-pdf](/abap-pdf/) at `951f3d9` - source: [zabapdoc_if_adoc_pdf_signer.intf.abap](https://github.com/abap-documents/abap-pdf/blob/951f3d98a392f13fb7ba9ceb1ee677898e7c1fbf/src/zabapdoc_if_adoc_pdf_signer.intf.abap)

## Methods

| Method | |
| --- | --- |
| [`sign`](#sign) | Sign the bytes of a file |

### sign

*Instance method.* Sign the bytes of a file

| Parameter | Kind | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `data` | importing | `xstring` |  | every byte of the file but the room for the signature - what the digest is made of |
| `result` | returning | `xstring` |  | the signature: a CMS SignedData (PKCS #7), DER encoded, without the content (detached), with the certificate of the signer in it |

:::

<!-- generated:end -->
