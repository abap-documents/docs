# What is not supported

This page lists what abap-einvoice does not do, so that you know before you build on it what your own code or another tool has to cover.

## Profiles and versions

- **The profiles MINIMUM, BASIC WL, BASIC and EXTENDED of ZUGFeRD and Factur-X.** `write( )`, `validate( )` and `validate_invoice( )` take `EN 16931` and `XRECHNUNG` only; any other profile raises `zabaputil_cx_util_einv_error`. `read( )` reads a file of another profile as far as the model has fields for it and lists the rest in `skipped( )` - see [Reading](./reading#what-is-skipped).
- **One version of XRechnung**: 3.0, with the rules of the validator configuration for XRechnung 3.0.2 (release 2026-08-31). Other versions cannot be chosen.
- **The extension and the CVD of XRechnung** (rules `BR-DEX-*`, `BR-DE-CVD-*`): their specification identifiers are no profile of the library.
- **The rules of other countries.** The rules are those of EN 16931 and of XRechnung; see [Validating](./validating#which-rules-run-for-which-profile).

## Document types

`write( )` writes a commercial invoice (`380`) and a credit note (`381`) only. A corrected invoice (`384`), a self-billed invoice (`389`) or any other type code raises the exception. `read( )` reads them.

## The model

- **The fields of the core model of EN 16931, nothing beyond.** Elements that only the profile EXTENDED of ZUGFeRD or other extensions have are skipped when reading.
- **One preceding invoice in CII.** The model holds several (`t_preceding`), the CII writer writes the first.
- **The name of a project** (`SpecifiedProcuringProject/Name` in CII) and **the network of a payment card** (UBL) are dropped when reading; the model has no field for them.
- **Code lists of one release.** The codes are those of the CEN validation artifacts `validation-1.3.16`, held in `zabaputil_cl_util_einv_code`; a system's own code tables are not used.

## PDF

- **No PDF.** A ZUGFeRD or Factur-X file is a PDF/A-3 with the CII XML embedded. abap-einvoice writes the XML only. The PDF is the work of abap-pdf, whose method `attach_invoice( )` of `zabaputil_cl_util_pdf` embeds an XML - see [ZUGFeRD files](/abap-pdf/zugferd); abap-einvoice does not test the two together.
- **No XML from a received PDF.** `read( )` takes XML. Taking the XML out of a ZUGFeRD or Factur-X PDF is not done by abap-einvoice.

## Around the invoice

- **Filling the invoice from SAP documents** - billing documents, FI documents. The library starts from `ty_s_invoice`; how it is filled is up to the caller.
- **Sending and receiving** - Peppol, e-mail, portals.
- **Archiving.**

## Assurance

A file the KoSIT validator and Mustang accept is valid for these validators, and `validate( )` returning no finding means the invoice breaks none of the rules the library checks. Neither is an assurance that an invoice meets the law: whoever issues an invoice checks that. See [License](/get-started/license).
