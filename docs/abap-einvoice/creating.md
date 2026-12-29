# Creating

After this page you can turn an invoice held as ABAP data into an e-invoice XML file - EN 16931 or XRechnung in the CII or the UBL syntax, or one of the profiles of ZUGFeRD in CII - with its totals calculated.

The method is `zabapdoc_cl_adoc_einv=>write( )`: the invoice, a syntax and a profile go in, the XML comes out as an `xstring` in UTF-8.

## The shortest call

The examples of this page take their invoice from a small class of their own. To try `write( )` without one, `zabapdoc_cl_adoc_einv_demo=>invoice( )` returns a complete invoice - see [the sample invoice](/abap-einvoice/#a-sample-invoice-to-try).

```abap
CLASS zcl_einvoice_sample DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! An invoice of ACME GmbH to Example AG, without amounts
    CLASS-METHODS invoice
      RETURNING
        VALUE(result) TYPE zabapdoc_cl_adoc_einv=>ty_s_invoice.
ENDCLASS.

CLASS zcl_einvoice_sample IMPLEMENTATION.
  METHOD invoice.
    result = VALUE #(
      number          = `RE-2027-0001`
      issue_date      = `20270115`
      currency        = `EUR`
      due_date        = `20270214`
      buyer_reference = `04011000-12345-34`
      seller          = VALUE #(
        name               = `ACME GmbH`
        vat_id             = `DE123456789`
        electronic_address = VALUE #( id = `invoice@acme.example` scheme = `EM` )
        address            = VALUE #( line1 = `Sample Street 1` city = `Berlin`
                                       post_code = `10115` country = `DE` )
        contact            = VALUE #( name = `Accounts receivable` phone = `+49 30 1234567`
                                       email = `ar@acme.example` ) )
      buyer           = VALUE #(
        name               = `Example AG`
        electronic_address = VALUE #( id = `invoices@example.example` scheme = `EM` )
        address            = VALUE #( line1 = `Example Lane 2` city = `Hamburg` post_code = `20095` country = `DE` ) )
      delivery        = VALUE #( date = `20270110` )
      payment         = VALUE #( means_code = `58`
                                 t_account  = VALUE #( ( id = `DE21123456780000012345` ) )
                                 terms      = `Payable within 30 days net` )
      t_line          = VALUE #( ( id = `1` name = `Pump` quantity = 12 unit = `C62` net_price = `100.00`
                                   vat_category = `S` vat_rate = 19 ) ) ).
  ENDMETHOD.
ENDCLASS.
```

`calculate( )` fills in the amounts, `write( )` makes the XML:

```abap
DATA(ls_invoice) = zabapdoc_cl_adoc_einv=>calculate( zcl_einvoice_sample=>invoice( ) ).

DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write( invoice = ls_invoice
                                              syntax  = zabapdoc_cl_adoc_einv=>syntaxes-cii
                                              profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).
```

The line of the invoice comes out like this:

```xml
    <ram:IncludedSupplyChainTradeLineItem>
      <ram:AssociatedDocumentLineDocument>
        <ram:LineID>1</ram:LineID>
      </ram:AssociatedDocumentLineDocument>
      <ram:SpecifiedTradeProduct>
        <ram:Name>Pump</ram:Name>
      </ram:SpecifiedTradeProduct>
      <ram:SpecifiedLineTradeAgreement>
        <ram:NetPriceProductTradePrice>
          <ram:ChargeAmount>100</ram:ChargeAmount>
        </ram:NetPriceProductTradePrice>
      </ram:SpecifiedLineTradeAgreement>
      <ram:SpecifiedLineTradeDelivery>
        <ram:BilledQuantity unitCode="C62">12</ram:BilledQuantity>
      </ram:SpecifiedLineTradeDelivery>
      <ram:SpecifiedLineTradeSettlement>
        <ram:ApplicableTradeTax>
          <ram:TypeCode>VAT</ram:TypeCode>
          <ram:CategoryCode>S</ram:CategoryCode>
          <ram:RateApplicablePercent>19</ram:RateApplicablePercent>
        </ram:ApplicableTradeTax>
        <ram:SpecifiedTradeSettlementLineMonetarySummation>
          <ram:LineTotalAmount>1200.00</ram:LineTotalAmount>
        </ram:SpecifiedTradeSettlementLineMonetarySummation>
      </ram:SpecifiedLineTradeSettlement>
    </ram:IncludedSupplyChainTradeLineItem>
```

To store or send the file, take the `xstring` as it is: it is the content of the file, encoded in UTF-8.

## Syntaxes and profiles

| Parameter | Values | Default |
| --- | --- | --- |
| `syntax` | `syntaxes-cii` (`CII`), `syntaxes-ubl` (`UBL`) | `CII` |
| `profile` | a constant of `profiles`, see below | none - always give one |

Both are case-insensitive. The profile decides the specification identifier (`BT-24`) written into the file - whatever `specification_id` holds, `write( )` writes the one of the profile:

| Profile | Constant | `BT-24` | CII | UBL |
| --- | --- | --- | --- | --- |
| `EN 16931` | `profiles-en16931` | `urn:cen.eu:en16931:2017` | yes | yes |
| `XRECHNUNG` | `profiles-xrechnung` | `urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0` | yes | yes |
| `MINIMUM` | `profiles-minimum` | `urn:factur-x.eu:1p0:minimum` | yes | - |
| `BASIC WL` | `profiles-basic_wl` | `urn:factur-x.eu:1p0:basicwl` | yes | - |
| `BASIC` | `profiles-basic` | `urn:cen.eu:en16931:2017#compliant#urn:factur-x.eu:1p0:basic` | yes | - |
| `EXTENDED` | `profiles-extended` | `urn:cen.eu:en16931:2017#conformant#urn:factur-x.eu:1p0:extended` | yes | - |

The last four are the profiles of ZUGFeRD and Factur-X, which embed CII only; in UBL they raise the exception. What they write is described [below](#the-profiles-of-zugferd).

With `XRECHNUNG`, an empty business process (`BT-23`) is written as `urn:fdc:peppol.eu:2017:poacc:billing:01:1.0`, since XRechnung asks for one.

The two classes behind the facade can be called directly with the same parameters (without `syntax`): `zabapdoc_cl_adoc_einv_cii=>write( )` and `zabapdoc_cl_adoc_einv_ubl=>write( )`.

## The profiles of ZUGFeRD

`MINIMUM`, `BASIC WL` and `BASIC` are subsets: their schemas have no place for a part of what EN 16931 holds. `write( )` writes the same invoice as for `EN 16931` and leaves out every element - with all it contains - whose path is not in the schema of the profile. `EXTENDED` writes everything the model holds, as `EN 16931` does, with its own `BT-24`.

| Profile | What `write( )` leaves out |
| --- | --- |
| `MINIMUM` | Most of the invoice: no lines, no VAT breakdown, no payment, no addresses but the seller's country. What stays is the business process, the number, type code, issue date, buyer reference, purchase order reference, seller and buyer with name, legal and tax registration identifiers, the currency and four totals (`BT-109`, `BT-110`, `BT-112`, `BT-115`) |
| `BASIC WL` | The lines and what else its schema has no place for, such as the contact of the seller |
| `BASIC` | What its schema has no place for, such as the contact of the seller, the description and seller's identifier of an item, the name of a credit transfer account |
| `EXTENDED` | Nothing |

The element paths of each subset are generated from the Factur-X schemas that Mustang ships, as the library's `AGENTS.md` says. `zabapdoc_cl_adoc_einv_cii=>left_out( )` tells beforehand what a profile leaves out of an invoice:

```abap
DATA(ls_invoice) = zabapdoc_cl_adoc_einv=>calculate( zcl_einvoice_sample=>invoice( ) ).

" the paths of the elements MINIMUM has no place for
DATA(lt_left_out) = zabapdoc_cl_adoc_einv_cii=>left_out( invoice = ls_invoice
                                                          profile = zabapdoc_cl_adoc_einv=>profiles-minimum ).

DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write( invoice = ls_invoice
                                              profile = zabapdoc_cl_adoc_einv=>profiles-minimum ).
```

For the invoice of this page `lt_left_out` holds 13 paths, the local names from below the root, each once, in the order of the document. Its first rows:

```text
SupplyChainTradeTransaction/IncludedSupplyChainTradeLineItem
SupplyChainTradeTransaction/ApplicableHeaderTradeAgreement/SellerTradeParty/DefinedTradeContact
SupplyChainTradeTransaction/ApplicableHeaderTradeAgreement/SellerTradeParty/PostalTradeAddress/PostcodeCode
```

An element left out with its content is one row: the line is listed, not its parts. A zero amount that the writer puts where EN 16931 asks for one is no field filled and is not listed. For `EN 16931`, `XRECHNUNG` and `EXTENDED` the list is empty.

The XML of `MINIMUM` then reads:

```xml
  <rsm:SupplyChainTradeTransaction>
    <ram:ApplicableHeaderTradeAgreement>
      <ram:BuyerReference>04011000-12345-34</ram:BuyerReference>
      <ram:SellerTradeParty>
        <ram:Name>ACME GmbH</ram:Name>
        <ram:PostalTradeAddress>
          <ram:CountryID>DE</ram:CountryID>
        </ram:PostalTradeAddress>
        <ram:SpecifiedTaxRegistration>
          <ram:ID schemeID="VA">DE123456789</ram:ID>
        </ram:SpecifiedTaxRegistration>
      </ram:SellerTradeParty>
      <ram:BuyerTradeParty>
        <ram:Name>Example AG</ram:Name>
      </ram:BuyerTradeParty>
    </ram:ApplicableHeaderTradeAgreement>
    <ram:ApplicableHeaderTradeDelivery/>
    <ram:ApplicableHeaderTradeSettlement>
      <ram:InvoiceCurrencyCode>EUR</ram:InvoiceCurrencyCode>
      <ram:SpecifiedTradeSettlementHeaderMonetarySummation>
        <ram:TaxBasisTotalAmount>1200.00</ram:TaxBasisTotalAmount>
        <ram:TaxTotalAmount currencyID="EUR">228.00</ram:TaxTotalAmount>
        <ram:GrandTotalAmount>1428.00</ram:GrandTotalAmount>
        <ram:DuePayableAmount>1428.00</ram:DuePayableAmount>
      </ram:SpecifiedTradeSettlementHeaderMonetarySummation>
    </ram:ApplicableHeaderTradeSettlement>
  </rsm:SupplyChainTradeTransaction>
```

The delivery has no content in `MINIMUM`; an element without content is written as `<name/>`. `validate_invoice( )` reports each path left out as a warning `NOT-IN-PROFILE` - see [Validating](./validating#the-profiles-of-zugferd).

`EXTENDED` adds fields beyond EN 16931 that the model does not hold; they are not written - see [What is not supported](./not-supported#profiles-and-versions).

The XML is what ZUGFeRD and Factur-X embed into a PDF/A-3. abap-einvoice does not make the PDF; [ZUGFeRD files](/abap-pdf/zugferd) of the abap-pdf chapter shows how `attach_invoice( )` embeds the XML. Its `level` takes the same text as the `profile` of `write( )`.

## Invoice and credit note

`write( )` writes four document types (`BT-3`): `type_codes-invoice` (`380`, a commercial invoice), `type_codes-credit_note` (`381`, a credit note), `type_codes-corrected` (`384`, a corrected invoice, which names the one it corrects in `t_preceding`) and `type_codes-self_billed` (`389`, an invoice the buyer issues). An empty type code is written as `380`; any other code raises the exception. A credit note usually names the invoice it corrects in `t_preceding`:

```abap
DATA(ls_invoice) = zabapdoc_cl_adoc_einv=>calculate( zcl_einvoice_sample=>invoice( ) ).
ls_invoice-type_code   = zabapdoc_cl_adoc_einv=>type_codes-credit_note.
ls_invoice-t_preceding = VALUE #( ( number = `RE-2026-0042` issue_date = `20261215` ) ).

DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write( invoice = ls_invoice
                                              syntax  = zabapdoc_cl_adoc_einv=>syntaxes-ubl
                                              profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).
```

In UBL a credit note has a root of its own, `CreditNote`, and its lines are `CreditNoteLine`s:

```xml
<CreditNote xmlns="urn:oasis:names:specification:ubl:schema:xsd:CreditNote-2" ...>
  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:xeinkauf.de:kosit:xrechnung_3.0</cbc:CustomizationID>
  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>
  <cbc:ID>RE-2027-0001</cbc:ID>
  <cbc:IssueDate>2027-01-15</cbc:IssueDate>
  <cbc:CreditNoteTypeCode>381</cbc:CreditNoteTypeCode>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  <cbc:BuyerReference>04011000-12345-34</cbc:BuyerReference>
  <cac:BillingReference>
    <cac:InvoiceDocumentReference>
      <cbc:ID>RE-2026-0042</cbc:ID>
      <cbc:IssueDate>2026-12-15</cbc:IssueDate>
    </cac:InvoiceDocumentReference>
  </cac:BillingReference>
```

`validate( )` finds nothing wrong with this file.

## How values are written

| What | CII | UBL |
| --- | --- | --- |
| An empty optional field | No element | No element |
| An amount | 2 decimals and a dot: `1200.00` | The same, with `currencyID` (`BT-5`; `BT-111` that of `BT-6`) |
| A quantity, a price, a rate | No trailing zeros: `12`, `100`, `19`, `5.5` | The same |
| A date | Format 102: `20270115` | `2027-01-15` |

A few fields are written by rules of their own:

- `BT-107` and `BT-108` (the sums of allowances and charges) are written when there is an allowance or charge or the amount is not zero; `BT-113` and `BT-114` (paid, rounding) only when they are not zero; `BT-111` only when the VAT accounting currency (`BT-6`) differs from the invoice currency.
- `BT-7` (the tax point date) is written into the first row of the VAT breakdown in CII, `BT-8` (its code) into every row. `BT-8` is held with the codes of CII (`5`, `29`, `72`) and written in UBL with those of UBL (`3`, `35`, `432`).
- The VAT category `O` (not subject to VAT) writes the rate 0 in the VAT breakdown and no rate at a line, an allowance or a charge.
- CII writes one payment means per credit transfer account (`BG-17`); the first one also carries the card (`BG-18`) and the debited account (`BT-91`). The IBAN is written as `IBANID`.
- A party identifier without a scheme is a `ram:ID` in CII, one with a scheme a `ram:GlobalID`.
- The CII of `EN 16931` and `XRECHNUNG` holds one preceding invoice (`BG-3`): the first row of `t_preceding` is written, and `left_out( )` lists the others. `BASIC WL`, `BASIC`, `EXTENDED` and UBL hold them all.
- In UBL: a note with a subject code is written `#code#text`; a sales order reference (`BT-14`) without a purchase order reference writes the order identifier `NA`; a payment card gets the network `mapped-from-cii` (UBL asks for one, the model has none); in a credit note the due date (`BT-9`) is the `PaymentDueDate` of the first payment means; an invoice without one gets a payment means with the code `1` (instrument not defined) for it.

## The totals

`write( )` writes the amounts as the invoice holds them; it calculates nothing. Fill them yourself, or let `zabapdoc_cl_adoc_einv=>calculate( )` do it:

```abap
DATA(ls_invoice) = zabapdoc_cl_adoc_einv=>calculate( VALUE #(
  currency           = `EUR`
  t_line             = VALUE #(
    ( id = `1` name = `Pump` quantity = 2 unit = `C62` net_price = `450.00` vat_category = `S` vat_rate = 19 )
    ( id = `2` name = `Manual` quantity = 1 unit = `C62` net_price = `24.90` vat_category = `S` vat_rate = 7 )
    ( id = `3` name = `Seal` quantity = 3 unit = `C62` net_price = `12.50` vat_category = `S` vat_rate = 19
      t_allowance_charge = VALUE #( ( charge = abap_false base_amount = `37.50` percent = 10 reason = `Discount` ) ) ) )
  t_allowance_charge = VALUE #(
    ( charge = abap_true amount = `15.00` vat_category = `S` vat_rate = 19 reason = `Freight` reason_code = `FC` ) )
  totals             = VALUE #( paid = `100.00` ) ) ).
```

Running it gives:

| Field | Value | How |
| --- | --- | --- |
| `t_line[ 1 ]-net_amount` | 900.00 | 2 x 450.00 |
| `t_line[ 2 ]-net_amount` | 24.90 | 1 x 24.90 |
| `t_line[ 3 ]-net_amount` | 33.75 | 3 x 12.50 less 10 % of 37.50 |
| `t_vat[ 1 ]` | S, 19, 948.75, 180.26 | 900.00 + 33.75 + 15.00 freight; 19 % of it, rounded |
| `t_vat[ 2 ]` | S, 7, 24.90, 1.74 | 7 % of 24.90, rounded |
| `totals-line_total` | 958.65 | |
| `totals-charge_total` | 15.00 | |
| `totals-net_total` | 973.65 | |
| `totals-vat_total` | 182.00 | |
| `totals-gross_total` | 1155.65 | |
| `totals-due` | 1055.65 | Less the 100.00 paid |

What `calculate( )` does, in this order:

1. **Each line**: when it has no net price but a gross price, the net price is the gross price less the discount. The net amount (`BT-131`) is quantity times net price, divided by the price base quantity (1 when empty) - calculated with 10 decimals, then rounded. A line allowance or charge with a base amount and a percentage but no amount gets base amount times percentage; allowances are subtracted, charges added.
2. **Document allowances and charges** with a base amount and a percentage but no amount get base amount times percentage.
3. **The VAT breakdown** (`t_vat`) is built anew: one row per VAT category and rate of the lines, allowances and charges, in the order they first come. The tax amount is the taxable amount times the rate, rounded; it is zero for the categories `E`, `Z`, `AE`, `K`, `G` and `O`. An exemption reason and code the invoice had for that category and rate stay.
4. **The totals** `BT-106` to `BT-110`, `BT-112` and `BT-115`. The amount due is the gross total less the paid amount plus the rounding amount.

Every amount is rounded to 2 decimals, half away from zero. `calculate( )` overwrites what it calculates; the paid amount (`BT-113`), the rounding amount (`BT-114`) and the VAT total in the accounting currency (`BT-111`) stay as you gave them. When you fill the amounts yourself, [`validate( )`](./validating) checks them against each other (rules `BR-CO-10` to `BR-CO-17`).

## Errors

Every class raises `zabapdoc_cx_adoc_einv_error`. It inherits from `cx_no_check`, so it needs no `RAISING` clause, but you can catch it:

```abap
TRY.
    DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write( invoice = zcl_einvoice_sample=>invoice( )
                                                  syntax  = zabapdoc_cl_adoc_einv=>syntaxes-ubl
                                                  profile = zabapdoc_cl_adoc_einv=>profiles-basic ).
  CATCH zabapdoc_cx_adoc_einv_error INTO DATA(lx_error).
    " Profile BASIC does not exist in UBL
    DATA(lv_text) = lx_error->get_text( ).
ENDTRY.
```

`write( )` raises for a profile that is none of the six, a profile of ZUGFeRD in UBL, a syntax other than `CII` and `UBL`, and a document type other than `380` and `381`. The profile is checked first, so an unknown profile raises for either syntax.

`write( )` does not check the invoice: it writes what the structure holds. Check the result with [`validate( )`](./validating).

## What checks the files

The sample invoices of the library's unit tests - for `EN 16931` and `XRECHNUNG` in both syntaxes, among them the invoice of `zabapdoc_cl_adoc_einv_demo` - are written and validated in the workflow `einvoice_validate` of the library by the KoSIT validator 1.6.3 with the configuration for XRechnung 3.0.2 (release 2026-08-31) and by Mustang-CLI 2.27.0. The workflow has at least one file per profile: those of `MINIMUM`, `BASIC WL`, `BASIC` and `EXTENDED` are CII and validated by Mustang alone, since the KoSIT configuration has no scenario for them. Any error fails the workflow.

The workflow `zugferd_pdf` prints one sample invoice per profile as a PDF/A-3b with abap-pdf at a pinned commit and embeds the XML with `attach_invoice( )`; Mustang has to find each whole file valid.

A file these validators accept is valid for these validators - not more. See [How the libraries are tested](/get-started/testing).
