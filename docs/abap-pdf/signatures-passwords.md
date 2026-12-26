# Signatures and password protection

After this page you can protect a PDF with a password and with permissions, and prepare a PDF for a digital signature that your system's signing function makes.

Both are methods of the document, [`zabapdoc_cl_adoc_pdf`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf). A form gets them through its document: `build( )` returns it, `render( )` of the document writes the file.

## A password

```abap
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-t_element = VALUE #( ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = `Salary statement 2027` ) ).

DATA(lo_pdf) = zabapdoc_cl_adoc_pdf_form=>build( ls_form ).
lo_pdf->set_password( user  = `Open-4711`
                      owner = `Owner-0815` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

| Parameter | |
| --- | --- |
| `user` | The password that opens the file; empty for a file that opens without one, but keeps its permissions |
| `owner` | The password that lifts the permissions - required, `set_password( )` raises without it |
| `permissions` | What a reader who opened the file with the user password may do: the sum of the constants `cs_permission` of [`zabapdoc_cl_adoc_pdf_crypt`](/reference/abap-pdf/zabapdoc_cl_adoc_pdf_crypt). Printing by default (`2052`: `print` and `print_high`) |

| `cs_permission-` | Value | Allows |
| --- | --- | --- |
| `print` | 4 | Printing |
| `modify` | 8 | Changing the document |
| `copy` | 16 | Copying text and graphics |
| `annotate` | 32 | Adding comments, filling fields |
| `fill_forms` | 256 | Filling fields |
| `extract` | 512 | Extracting text and graphics for accessibility |
| `assemble` | 1024 | Inserting, rotating and deleting pages |
| `print_high` | 2048 | Printing in full quality |

```abap
DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
lo_pdf->add_page( )->set_font( lo_pdf->font( ) )->text( x = 20 y = 30 val = `Read, print and copy` ).
lo_pdf->set_password( owner       = `Owner-0815`
                      permissions = zabapdoc_cl_adoc_pdf_crypt=>cs_permission-print
                                  + zabapdoc_cl_adoc_pdf_crypt=>cs_permission-print_high
                                  + zabapdoc_cl_adoc_pdf_crypt=>cs_permission-copy ).
DATA(lv_pdf) = lo_pdf->render( ).
```

Permissions are a promise a viewer keeps, not a lock: a program that ignores them can still read a file it can open. Only the user password keeps a reader out.

### How it is encrypted

The standard security handler of PDF, revision 4, with AES-128 (AESV2): every string and stream of the file is encrypted with a key of its own object and a random initialization vector. AES, RC4 and the key derivation are plain ABAP; only MD5 comes from the system, through the library's context class. The library checked its AES and RC4 against the test vectors of FIPS-197 and RC4, and opened a whole file with qpdf and pypdf with the user and the owner password.

A password with an umlaut or an accent is encoded in Latin-1, a byte per character. A program that is given it as bytes, as qpdf or poppler on a command line, needs it in Latin-1 too.

AES in plain ABAP is slow for large streams; the library has not measured it on an ABAP system. Keep large images out of a file you encrypt, or try it with your data.

Refused - `render( )` raises `zabapdoc_cx_adoc_pdf_error`:

- a file that is [PDF/A](./pdfa-attachments) - PDF/A forbids encryption;
- a file that is also signed;
- a file with [a page of an existing PDF](./existing-pdf) in it - its bytes are copied, not taken apart, so they cannot be encrypted.

## A signature

A signature says who signed a file and that nothing was changed since. abap-pdf does the part of it that is PDF; **the signature itself is not made by abap-pdf** - a private key belongs into a PSE or a signing service, not into an ABAP variable. You write a class that implements [`zabapdoc_if_adoc_pdf_signer`](/reference/abap-pdf/zabapdoc_if_adoc_pdf_signer) with what your system has for signing: on Standard ABAP the Secure Store and Forwarding functions (`SSF_KRN_SIGN`) with a PSE, elsewhere a signing service.

```abap
CLASS zcl_signing_service DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! A CMS SignedData (PKCS #7) of the bytes, DER encoded, detached,
    "! with the certificate of the signer
    CLASS-METHODS cms
      IMPORTING
        data          TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_signing_service IMPLEMENTATION.
  METHOD cms.
    " call the signing function of your system here - SSF_KRN_SIGN with
    " the PSE of the signer, or a signing service - and return what it returns
    CLEAR result.
  ENDMETHOD.
ENDCLASS.
```

```abap
CLASS zcl_pdf_signer DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_signer.
ENDCLASS.

CLASS zcl_pdf_signer IMPLEMENTATION.
  METHOD zabapdoc_if_adoc_pdf_signer~sign.
    result = zcl_signing_service=>cms( data ).
  ENDMETHOD.
ENDCLASS.
```

The document is signed when it is rendered:

```abap
DATA(ls_form) = zabapdoc_cl_adoc_pdf_form=>new_form( ).
ls_form-t_element = VALUE #( ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text text = `Contract 2027-001` ) ).

DATA(lo_pdf) = zabapdoc_cl_adoc_pdf_form=>build( ls_form ).
lo_pdf->set_signature( signer   = NEW zcl_pdf_signer( )
                       reason   = `Approved`
                       location = `Sample City` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

`render( )` writes the file with room for the signature, hands the signer every byte of the file but that room, and puts what the signer returns into it.

| Parameter of `set_signature( )` | |
| --- | --- |
| `signer` | Your class |
| `name` | Who signs, when the certificate does not say it |
| `reason`, `location`, `contact` | Why, where, and how the signer is reached - shown by a viewer |
| `size` | The room for the signature in bytes, 8192 by default. `render( )` raises when the signer returns more - a signature with a certificate chain and a time stamp needs more room |
| `subfilter` | What the signature is: `adbe.pkcs7.detached` (the default), or `ETSI.CAdES.detached` for PAdES - your signer has to make it that |

What the file gets: the signature dictionary, an invisible signature field on the first page (no appearance - so a PDF/A file needs none), and the form dictionary of the catalog with `/SigFlags 3`. A signed file is written as PDF 1.6, or as PDF 1.7 when it is PDF/A or tagged. A signature works with [PDF/A](./pdfa-attachments) and with [tagged PDF](./tagged-pdf).

`render( )` raises when the signer returns nothing, when the signature is larger than `size`, and for a file that is also encrypted.

### What is checked

No signer of an SAP system has been run - the library is tested without one. Outside its unit tests the library checked a signer that calls `openssl cms -sign` on a throwaway certificate: poppler's `pdfsig` reported "Signature is Valid" and "Total document signed", for `adbe.pkcs7.detached` and `ETSI.CAdES.detached`, on a form that was PDF/A-3b and tagged at once. Whether your signer's CMS is accepted is for you to check with `pdfsig` or a viewer.

## What is not supported

- A visible signature - the field has no appearance.
- A certification signature (DocMDP), a second signature in an incremental update.
- Revocation data for long-term validation (PAdES B-LT).
- Encryption other than AES-128: no AES-256, no certificate (public key) encryption.
- Signing and encrypting the same file.
