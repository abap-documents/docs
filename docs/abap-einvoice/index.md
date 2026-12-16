---
title: abap-einvoice
---

# Overview

abap-einvoice turns an invoice held as ABAP data into an e-invoice XML file - EN 16931, XRechnung or a profile of ZUGFeRD - reads such a file back into the same data, and checks it against the business rules of EN 16931 and XRechnung - in plain ABAP, without an add-on, a cloud service or middleware.

## What an e-invoice is

An e-invoice is not a PDF but structured data: an XML file that a program of the buyer can read without a person typing it in. The European standard EN 16931 defines what such an invoice holds - its business terms, numbered `BT-1` (the invoice number), `BT-2` (the issue date) and so on, grouped into business groups such as `BG-4` (the seller). The standard allows two XML syntaxes for the same content:

| Syntax | Root element | Short name |
| --- | --- | --- |
| UN/CEFACT Cross Industry Invoice | `CrossIndustryInvoice` | CII |
| OASIS Universal Business Language | `Invoice` or `CreditNote` | UBL |

For an ABAP developer this means: fill one structure, choose a syntax and a profile, get the bytes of the XML back.

## The formats

| Format | What it is | In abap-einvoice |
| --- | --- | --- |
| EN 16931 | The core invoice of the European standard | Profile `EN 16931`, in CII or UBL |
| XRechnung | The German specification built on EN 16931 (version 3.0), with rules of its own | Profile `XRECHNUNG`, in CII or UBL |
| ZUGFeRD, Factur-X | A PDF/A-3 a person can read, with a CII XML embedded | The XML, in CII: the profiles `MINIMUM`, `BASIC WL`, `BASIC` and `EXTENDED`, and `EN 16931` and `XRECHNUNG` as well. The PDF is made by [abap-pdf](/abap-pdf/zugferd) |

## What the library does

- **Create**: [`write( )`](./creating) makes the XML of an invoice, in CII or UBL, for the profile `EN 16931` or `XRECHNUNG`; in CII also for the profiles of ZUGFeRD, leaving out what a profile has no place for. `calculate( )` fills the line amounts, the VAT breakdown and the totals first, if you want it to.
- **Read**: [`read( )`](./reading) takes an XML in either syntax and returns the same ABAP structure. What the model has no place for is listed, not lost silently.
- **Validate**: [`validate( )`](./validating) checks the rules of EN 16931 and, for XRechnung, the rules of XRechnung, and returns one finding per broken rule: its identifier, the business term, the field and a text. For `MINIMUM`, `BASIC WL` and `BASIC` it also warns about each filled field the profile has no place for.

The invoice itself is one deep structure, `zabaputil_cl_util_einv=>ty_s_invoice`: [The invoice as data](./model) lists its fields.

## The shortest invoice

```abap
DATA(ls_invoice) = zabaputil_cl_util_einv=>calculate( VALUE #(
  number          = `RE-2027-0001`
  issue_date      = `20270115`
  currency        = `EUR`
  due_date        = `20270214`
  buyer_reference = `04011000-12345-34`
  seller          = VALUE #(
    name               = `ACME GmbH`
    vat_id             = `DE123456789`
    electronic_address = VALUE #( id = `invoice@acme.example` scheme = `EM` )
    address            = VALUE #( line1 = `Musterstraße 1` city = `Berlin` post_code = `10115` country = `DE` )
    contact            = VALUE #( name = `Accounts receivable` phone = `+49 30 1234567` email = `ar@acme.example` ) )
  buyer           = VALUE #(
    name               = `Example AG`
    electronic_address = VALUE #( id = `invoices@example.example` scheme = `EM` )
    address            = VALUE #( line1 = `Beispielweg 2` city = `Hamburg` post_code = `20095` country = `DE` ) )
  delivery        = VALUE #( date = `20270110` )
  payment         = VALUE #( means_code = `58`
                             t_account  = VALUE #( ( id = `DE21123456780000012345` ) )
                             terms      = `Payable within 30 days net` )
  t_line          = VALUE #( ( id = `1` name = `Pump` quantity = 12 unit = `C62` net_price = `100.00`
                               vat_category = `S` vat_rate = 19 ) ) ) ).

" an XRechnung in the CII syntax, as UTF-8 bytes
DATA(lv_xml) = zabaputil_cl_util_einv=>write( invoice = ls_invoice
                                              profile = zabaputil_cl_util_einv=>profiles-xrechnung ).

" the rules of EN 16931 and XRechnung: no finding for this invoice
DATA(lt_finding) = zabaputil_cl_util_einv=>validate( lv_xml ).
```

`calculate( )` computes the line amount (12 x 100.00), the VAT breakdown (19 % of 1200.00) and the totals. `write( )` returns the XML as an `xstring`; its beginning reads:

```xml
<?xml version="1.0" encoding="UTF-8"?>
<rsm:CrossIndustryInvoice xmlns:rsm="urn:un:unece:uncefact:data:standard:CrossIndustryInvoice:100" ...>
  <rsm:ExchangedDocumentContext>
    <ram:BusinessProcessSpecifiedDocumentContextParameter>
      <ram:ID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</ram:ID>
    </ram:BusinessProcessSpecifiedDocumentContextParameter>
    <ram:GuidelineSpecifiedDocumentContextParameter>
      <ram:ID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</ram:ID>
    </ram:GuidelineSpecifiedDocumentContextParameter>
  </rsm:ExchangedDocumentContext>
  <rsm:ExchangedDocument>
    <ram:ID>RE-2027-0001</ram:ID>
    <ram:TypeCode>380</ram:TypeCode>
```

and its totals:

```xml
      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
        <ram:LineTotalAmount>1200.00</ram:LineTotalAmount>
        <ram:TaxBasisTotalAmount>1200.00</ram:TaxBasisTotalAmount>
        <ram:TaxTotalAmount currencyID="EUR">228.00</ram:TaxTotalAmount>
        <ram:GrandTotalAmount>1428.00</ram:GrandTotalAmount>
        <ram:DuePayableAmount>1428.00</ram:DuePayableAmount>
      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
```

The type code was left empty and is written as `380`, a commercial invoice. The business process (`BT-23`) was left empty too; the profile `XRECHNUNG` writes the one XRechnung asks for.

## A sample invoice to try

`zabaputil_cl_util_einv_demo=>invoice( )` returns a complete invoice, so that the classes can be tried without filling a structure first:

```abap
DATA(ls_invoice) = zabaputil_cl_util_einv_demo=>invoice( ).

DATA(lv_xml) = zabaputil_cl_util_einv=>write( invoice = ls_invoice
                                              profile = zabaputil_cl_util_einv=>profiles-xrechnung ).
```

The invoice `RE-2027-0100` of ACME GmbH to Example AG holds seller and buyer with address and electronic address, a contact of the seller, an order reference, a note, a delivery date, three lines at 19 % and 7 %, a discount of 2 % and a freight charge on the document, a SEPA credit transfer and payment terms. Its amounts are those of `calculate( )`:

| What | Amount |
| --- | --- |
| Lines (`BT-106`) | 900.00 + 255.00 + 24.90 = 1179.90 |
| Discount, freight (`BT-107`, `BT-108`) | 18.00, 15.00 |
| Without VAT (`BT-109`) | 1176.90 |
| VAT 19 % of 1152.00, 7 % of 24.90 | 218.88, 1.74 |
| VAT total (`BT-110`) | 220.62 |
| With VAT, due (`BT-112`, `BT-115`) | 1397.52 |

Run under the transpiler, `validate_invoice( )` finds no error in it for any profile - for `MINIMUM`, `BASIC WL` and `BASIC` only warnings about what the profile leaves out - and `validate( )` finds nothing in the CII XML `write( )` makes of it in any profile. The workflow `einvoice_validate` of the library hands it, as an XRechnung in CII and in UBL, to the KoSIT validator and to Mustang. Its data is made up.

## The classes

| Class | What it is for |
| --- | --- |
| [`zabaputil_cl_util_einv`](/reference/abap-einvoice/zabaputil_cl_util_einv) | The one a caller needs: the types of the model, `write( )`, `calculate( )`, `read( )`, `validate( )`, `validate_invoice( )` |
| [`zabaputil_cl_util_einv_cii`](/reference/abap-einvoice/zabaputil_cl_util_einv_cii), [`zabaputil_cl_util_einv_ubl`](/reference/abap-einvoice/zabaputil_cl_util_einv_ubl) | The writer and reader of each syntax; `skipped( )` and `findings( )` of the last read; in CII `left_out( )`, what a profile of ZUGFeRD leaves out |
| [`zabaputil_cl_util_einv_rule`](/reference/abap-einvoice/zabaputil_cl_util_einv_rule), [`zabaputil_cl_util_einv_rule_de`](/reference/abap-einvoice/zabaputil_cl_util_einv_rule_de) | The rules of EN 16931 and of XRechnung |
| [`zabaputil_cl_util_einv_code`](/reference/abap-einvoice/zabaputil_cl_util_einv_code) | The code lists the rules check against |
| [`zabaputil_cl_util_einv_demo`](/reference/abap-einvoice/zabaputil_cl_util_einv_demo) | `invoice( )`, the sample invoice to try the classes with |
| [`zabaputil_cx_util_einv_error`](/reference/abap-einvoice/zabaputil_cx_util_einv_error) | The one exception every class raises |

abapGit installs the library alone; it needs no other library. [Installation](/get-started/) says how.

## How it is checked

The library is checked by abaplint and by its unit tests transpiled to JavaScript, not on an SAP system - [How the libraries are tested](/get-started/testing) says what a green run proves. The sample invoices of its tests, at least one per profile, are written and given to two validators in the workflow `einvoice_validate` of the library:

- the KoSIT validator 1.6.3 with the validator configuration for XRechnung 3.0.2 (release 2026-08-31), for `EN 16931` and `XRECHNUNG` in both syntaxes - its configuration has no scenario for the other profiles;
- Mustang-CLI 2.27.0, for every profile.

The workflow `zugferd_pdf` prints one sample invoice per profile as a PDF/A-3b with abap-pdf, embeds the XML, and has Mustang validate each whole file.

A file these validators accept is valid for these validators. That is no assurance that an invoice meets the law: whoever issues an invoice checks that.
