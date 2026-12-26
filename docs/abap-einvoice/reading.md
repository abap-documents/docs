# Reading

After this page you can turn a received XML invoice - CII or UBL - into the ABAP structure `ty_s_invoice`, and see what of it the structure has no place for.

The method is `zabapdoc_cl_adoc_einv=>read( )`: the XML goes in as an `xstring`, the invoice comes out. The syntax is told by the root element, so you do not need to know it in advance.

## The shortest call

```abap
" an invoice as it arrives - here one written a moment ago
DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write(
                   invoice = VALUE #( number     = `RE-2027-0003`
                                      issue_date = `20270301`
                                      currency   = `EUR`
                                      seller     = VALUE #( name = `ACME GmbH` vat_id = `DE123456789` )
                                      buyer      = VALUE #( name = `Example AG` ) )
                   syntax  = zabapdoc_cl_adoc_einv=>syntaxes-ubl
                   profile = zabapdoc_cl_adoc_einv=>profiles-en16931 ).

DATA(ls_invoice) = zabapdoc_cl_adoc_einv=>read( lv_xml ).
" ls_invoice-number is RE-2027-0003, ls_invoice-seller-vat_id DE123456789
```

| Root element | Syntax | Read by |
| --- | --- | --- |
| `CrossIndustryInvoice` | CII | `zabapdoc_cl_adoc_einv_cii=>read( )` |
| `Invoice`, `CreditNote` | UBL | `zabapdoc_cl_adoc_einv_ubl=>read( )` |

Any other root, or an XML that is not well-formed, raises `zabapdoc_cx_adoc_einv_error`. The elements are recognized by their local names along their path from the root, so the namespace prefixes may be any - `ram:`, `cac:`, a default namespace or others.

## What is skipped

An element the model has no place for is left out, with everything inside it. `read( )` cannot return that list beside the invoice, so the class of the syntax keeps it until the next read: `skipped( )` of `zabapdoc_cl_adoc_einv_cii` or `zabapdoc_cl_adoc_einv_ubl` returns it. Call the class of the syntax directly when you want the list:

```abap
CLASS zcl_inbound_invoice DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! A received CII invoice, and what of it was left out
    METHODS receive
      IMPORTING
        xml     TYPE xstring
      EXPORTING
        invoice TYPE zabapdoc_cl_adoc_einv=>ty_s_invoice
        skipped TYPE string_table.
ENDCLASS.

CLASS zcl_inbound_invoice IMPLEMENTATION.
  METHOD receive.
    invoice = zabapdoc_cl_adoc_einv_cii=>read( xml ).
    skipped = zabapdoc_cl_adoc_einv_cii=>skipped( ).
  ENDMETHOD.
ENDCLASS.
```

`skipped( )` holds one row per entry, in the order of the document:

- **an element the model has no place for**: its path, the local names from the root separated by `/` - for a referenced document or a tax registration of a type the model does not hold, followed by a blank and that type;
- **a value that could not be read** - a number or a date that is none: its path, a blank, and the text as it was.

For a CII invoice whose delivery names a ship-from party (`ShipFromTradeParty`, which the model has no field for) and whose quantity reads `twelve`, the list is:

```text
/CrossIndustryInvoice/SupplyChainTradeTransaction/IncludedSupplyChainTradeLineItem/SpecifiedLineTradeDelivery/BilledQuantity twelve
/CrossIndustryInvoice/SupplyChainTradeTransaction/ApplicableHeaderTradeDelivery/ShipFromTradeParty
```

The field of a value that could not be read stays initial - here the quantity of the line is 0. An empty list means: everything the document held has a field in the invoice, except what the table below says is dropped. The UBL reader writes its paths from its root, `/Invoice/...` or `/CreditNote/...`.

Some elements are read in a way the model asks for, rather than skipped:

| In the XML | In the invoice |
| --- | --- |
| CII: several notes of one line, several payment term descriptions | One text, the parts joined with a line feed |
| CII: several payment means | Type code and text of the first; the accounts of all of them |
| CII `AdditionalReferencedDocument` of the header | By its type code: `916` an attachment, `50` the tender reference (`BT-17`), `130` the invoiced object (`BT-18`); any other is skipped |
| CII `SpecifiedTaxRegistration/ID` | By its scheme: `VA` the VAT identifier, `FC` the tax registration identifier; any other is skipped |
| CII `SpecifiedProcuringProject/Name` | Read and dropped: the model holds the project identifier (`BT-11`) only |
| UBL note `#code#text` | Subject code (`BT-21`) and text (`BT-22`) when the code is one of UNTDID 4451; any other note stays whole in `BT-22` |
| UBL order identifier `NA` | No purchase order reference (`BT-13`) |
| UBL `AdditionalDocumentReference` | Without type code or `916` an attachment, `130` `BT-18`, `50` `BT-11`; any other is skipped |
| UBL `BT-8` codes `3`, `35`, `432` | The codes of CII, `5`, `29`, `72` |
| UBL network of a payment card | Dropped - the model has no field for it |

Texts and names are taken as they are; white space around a code, an identifier, a number, a date or an indicator is cut off. A value of white space only is no value.

## Amounts with more than 2 decimals

An amount of the model has 2 decimals, so reading would round a third decimal away silently. The readers note it instead: `findings( )` of `zabapdoc_cl_adoc_einv_cii` or `zabapdoc_cl_adoc_einv_ubl` lists every amount written with more than 2 decimals, as a finding of its rule (`BR-DEC-n`), with the path of the element in the XML. [`validate( )`](./validating) returns these findings together with those of the rules.

## Document types

`read( )` takes any type code (`BT-3`) - a partial invoice (`326`) is read like any other. `write( )` writes only `380`, `381`, `384` and `389`, so such an invoice cannot be written again as it is.

## Round trip

What `write( )` writes in the profiles `EN 16931` and `XRECHNUNG`, `read( )` returns as the same data - the unit tests show it for every sample invoice of the library and for an invoice with every field of the model filled, in both syntaxes. A few values differ by design: `BT-24` is the one of the profile written, an empty `BT-23` comes back filled with `XRECHNUNG`, CII holds only the first preceding invoice (`BG-3`), and `BT-111` comes back only when the VAT accounting currency differs from the invoice currency.

`EXTENDED` writes the same content with its own `BT-24`; for its sample file the unit tests read back the number, the name of the seller and the amount due, and find lines. A file of `MINIMUM`, `BASIC WL` or `BASIC` holds less than the invoice it was written from (see [Creating](./creating#the-profiles-of-zugferd)), so `read( )` returns less: a file of `MINIMUM` comes back with number, parties, currency and the four totals it holds, but without lines. What is not in the file is not in `skipped( )` either - that list names only what the file holds and the model has no place for.

The library also reads the valid CII instances of two public test collections (the XRechnung test suite `v2026-08-31` and the ZUGFeRD corpus), writes each again and reads it again; its `AGENTS.md` records **52 of 55** with the same data. The three that differ have the type codes `384` and `389`, which the writer does not write.

## Large files

Under the transpiler a very large document is slow: the library's `AGENTS.md` notes that the 25 MB invoice of 26,000 lines of the ZUGFeRD corpus does not finish within 5 minutes there. On an SAP system the XML reader of the kernel does that work; the library gives no figure for it.

## Reading a received PDF

A ZUGFeRD or Factur-X file is a PDF with the XML embedded. abap-pdf takes the embedded files out with `zabapdoc_cl_adoc_pdf_reader=>attachments( )`; `read( )` and `validate( )` then take the one that is an invoice:

```abap
CLASS zcl_received_zugferd DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    METHODS read_pdf
      IMPORTING
        iv_pdf     TYPE xstring
      EXPORTING
        es_invoice TYPE zabapdoc_cl_adoc_einv=>ty_s_invoice
        et_finding TYPE zabapdoc_cl_adoc_einv=>ty_t_finding.
ENDCLASS.

CLASS zcl_received_zugferd IMPLEMENTATION.
  METHOD read_pdf.
    " the files embedded into the PDF - abap-pdf
    DATA(lt_attachment) = zabapdoc_cl_adoc_pdf_reader=>attachments( iv_pdf ).

    " the invoice is the attachment read( ) takes - CII or UBL; it raises for any other file
    LOOP AT lt_attachment INTO DATA(ls_attachment).
      TRY.
          es_invoice = zabapdoc_cl_adoc_einv=>read( ls_attachment-content ).
          et_finding = zabapdoc_cl_adoc_einv=>validate( ls_attachment-content ).
          RETURN.
        CATCH zabapdoc_cx_adoc_einv_error ##NO_HANDLER.
      ENDTRY.
    ENDLOOP.
  ENDMETHOD.
ENDCLASS.
```

- **Two libraries.** `attachments( )` is part of abap-pdf, so both are installed - see [ZUGFeRD files](/abap-pdf/zugferd).
- **Each attachment** comes with its name, media type, description, the relation PDF/A-3 gives it (`Data`, `Alternative`, ...) and its bytes. The loop above does not rely on the name `factur-x.xml`: it takes the first file `read( )` accepts.
- **What raises:** `attachments( )` raises `zabapdoc_cx_adoc_pdf_error` for a file that is no PDF or is encrypted, for a damaged name tree and for a stream with a filter the reader does not know.
- **How it is checked:** the library's workflow `zugferd_pdf` writes one invoice of each profile as a PDF with abap-pdf, has Mustang validate the file, reads it back with `attachments( )` and `read( )` and compares the invoice with the one that went in - for `MINIMUM`, `BASIC WL` and `BASIC`, which hold less, with the one read from the XML before.
