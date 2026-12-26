# What is not supported

This page lists what abap-einvoice does not do, so that you know before you build on it what your own code or another tool has to cover.

## Profiles and versions

- **The profiles of ZUGFeRD in UBL.** `MINIMUM`, `BASIC WL`, `BASIC` and `EXTENDED` are written in CII only; with the syntax `UBL`, `write( )` raises `zabapdoc_cx_adoc_einv_error`. ZUGFeRD and Factur-X embed CII.
- **The fields `EXTENDED` adds beyond EN 16931.** The model holds the content of EN 16931; `EXTENDED` writes that with its own specification identifier. What the profile adds is not written, and `read( )` lists it in `skipped( )` - see [Reading](./reading#what-is-skipped). Among it: sub-lines and more identifiers and characteristics of a product; more parties, such as the ship-from party, the invoicer, the invoicee and the payer; delivery terms, a consignment, a delivery note; logistics service charges, partial and advance payments, penalty and discount terms. The library's [README](https://github.com/abap-documents/abap-einvoice/blob/9bbeaffb580f4a7d8c6c8b6e9fd319901338849c/README.md) lists them all, grouped as the schema groups them.
- **The rules of `MINIMUM` and `BASIC WL` themselves.** These profiles are no invoices in the sense of EN 16931; `validate( )` reports only what the profile has no place for, not the rules of their own Schematron - see [Validating](./validating#which-rules-run-for-which-profile).
- **One version of XRechnung**: 3.0, with the rules of the validator configuration for XRechnung 3.0.2 (release 2026-08-31). Other versions cannot be chosen.
- **The extension and the CVD of XRechnung** (rules `BR-DEX-*`, `BR-DE-CVD-*`): their specification identifiers are no profile of the library.
- **The rules of other countries.** The rules are those of EN 16931 and of XRechnung; see [Validating](./validating#which-rules-run-for-which-profile).

## Document types

`write( )` writes a commercial invoice (`380`), a credit note (`381`), a corrected invoice (`384`) and a self-billed invoice (`389`). Any other type code raises the exception. `read( )` reads it.

## The model

- **The fields of the core model of EN 16931, nothing beyond.** Elements that only the profile `EXTENDED` of ZUGFeRD or other extensions have are skipped when reading.
- **One preceding invoice in the CII of `EN 16931` and `XRECHNUNG`**, as their rules ask. The model holds several (`t_preceding`): the first is written, `left_out( )` lists the others. UBL holds them all.
- **The name of a project** (`SpecifiedProcuringProject/Name` in CII) and **the network of a payment card** (UBL) are dropped when reading; the model has no field for them.
- **Code lists of one release.** The codes are those of the CEN validation artifacts `validation-1.3.16`, held in `zabapdoc_cl_adoc_einv_code`; a system's own code tables are not used.

## PDF

- **No PDF.** A ZUGFeRD or Factur-X file is a PDF/A-3 with the CII XML embedded. abap-einvoice writes the XML only. The PDF is the work of abap-pdf, whose method `attach_invoice( )` of `zabapdoc_cl_adoc_pdf` embeds an XML - see [ZUGFeRD files](/abap-pdf/zugferd). The two libraries are installed separately; the workflow `zugferd_pdf` of abap-einvoice uses abap-pdf at a pinned commit to make one file per profile for Mustang.
- **A received PDF takes two libraries.** abap-einvoice reads XML; the XML is taken out of a ZUGFeRD or Factur-X PDF by `attachments( )` of abap-pdf - see [Reading a received PDF](./reading#reading-a-received-pdf).

## Around the invoice

- **Filling the invoice from SAP documents** - billing documents, FI documents. The library starts from `ty_s_invoice`; how it is filled is up to the caller.
- **Sending and receiving** - Peppol, e-mail, portals.
- **Archiving.**

## Assurance

A file the KoSIT validator or Mustang accepts is valid for that validator, and `validate( )` returning no finding means the invoice breaks none of the rules the library checks. Neither is an assurance that an invoice meets the law: whoever issues an invoice checks that. See [License](/get-started/license).
