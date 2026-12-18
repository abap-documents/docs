# zabapdoc_if_adoc_pdf_signer

<!-- generated:start - written by npm run generate:reference, do not edit -->

::: v-pre

Interface of [abap-pdf](/abap-pdf/) at `f759d2a` - source: [zabapdoc_if_adoc_pdf_signer.intf.abap](https://github.com/abap-documents/abap-pdf/blob/f759d2a5da5d991dc06522f063ae2de7c6318c90/src/zabapdoc_if_adoc_pdf_signer.intf.abap)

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
