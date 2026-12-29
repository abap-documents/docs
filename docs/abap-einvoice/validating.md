# Validating

After this page you can check an e-invoice - as XML or as ABAP data - against the business rules of EN 16931 and of XRechnung, see what a profile of ZUGFeRD leaves out, and act on each finding: which rule, how severe, which field, what is wrong.

The method is `zabapdoc_cl_adoc_einv=>validate( )`: it reads the XML, runs the rules of the profile and returns a table of findings. An empty table means the invoice breaks none of the rules the library checks.

## The shortest call

The example takes its invoice from a small class:

```abap
CLASS zcl_einvoice_sample DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! An XRechnung of ACME GmbH to Example AG, with its amounts
    CLASS-METHODS invoice
      RETURNING
        VALUE(result) TYPE zabapdoc_cl_adoc_einv=>ty_s_invoice.
ENDCLASS.

CLASS zcl_einvoice_sample IMPLEMENTATION.
  METHOD invoice.
    result = zabapdoc_cl_adoc_einv=>calculate( VALUE #(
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
                                   vat_category = `S` vat_rate = 19 ) ) ) ).
  ENDMETHOD.
ENDCLASS.
```

The invoice as it is gives no finding. Without the buyer reference and with a unit that is no code, it gives two:

```abap
DATA(ls_invoice) = zcl_einvoice_sample=>invoice( ).
CLEAR ls_invoice-buyer_reference.
ls_invoice-t_line[ 1 ]-unit = `PIECE`.

DATA(lv_xml) = zabapdoc_cl_adoc_einv=>write( invoice = ls_invoice
                                              profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).

DATA(lt_finding) = zabapdoc_cl_adoc_einv=>validate( lv_xml ).
LOOP AT lt_finding INTO DATA(ls_finding) WHERE severity = zabapdoc_cl_adoc_einv=>severity-error.
  " the invoice is not valid for this rule
ENDLOOP.
```

`lt_finding` then holds:

| `rule` | `severity` | `term` | `path` | `text` |
| --- | --- | --- | --- | --- |
| `BR-CL-23` | `WARNING` | `BT-130` | `T_LINE[1]-UNIT` | The code PIECE is not one of the list it is taken from. |
| `BR-DE-15` | `ERROR` | `BT-10` | `BUYER_REFERENCE` | The invoice has no buyer reference. |

The same file validated with `profile = zabapdoc_cl_adoc_einv=>profiles-en16931` gives one finding: `BR-CL-23`, as an `ERROR` - EN 16931 has no rule that asks for the buyer reference, and it grades the unit code as an error (see [the profiles](#which-rules-run-for-which-profile)).

## A finding

`validate( )` returns a `ty_t_finding`, one row per broken rule and place:

| Field | Holds |
| --- | --- |
| `rule` | The identifier of the rule: `BR-01`, `BR-CO-10`, `BR-DE-15`, `PEPPOL-EN16931-R010`; `NOT-IN-PROFILE` for a field a profile of ZUGFeRD leaves out |
| `severity` | `severity-error` (`ERROR`): the invoice breaks the rule and is not valid. `severity-warning` (`WARNING`): it is valid, but the rule advises against what it holds |
| `term` | The business term or group the finding is about (`BT-10`, `BG-16`); empty for `NOT-IN-PROFILE` |
| `path` | Where: the field in `ty_s_invoice` (`SELLER-NAME`, `T_LINE[2]-UNIT`); for a finding of reading, the path of the element in the XML; empty for `NOT-IN-PROFILE`, whose `text` names the path |
| `text` | What is wrong, in English - the library's own words, not those of the standard |

`path` uses the field names of [The invoice as data](./model), so a program can point a user at the field to correct.

## The parameters

```abap
" the profile from the file, as its BT-24 names it - here EN 16931, no finding
DATA(lt_from_file) = zabapdoc_cl_adoc_einv=>validate( zabapdoc_cl_adoc_einv=>write(
                                                           invoice = zcl_einvoice_sample=>invoice( )
                                                           profile = zabapdoc_cl_adoc_einv=>profiles-en16931 ) ).

" the profile given wins over the file - here two findings: BR-DE-21 (a warning, the file's
" BT-24 is not that of XRechnung) and PEPPOL-EN16931-R001 (an error, no business process)
DATA(lt_as_xrechnung) = zabapdoc_cl_adoc_einv=>validate(
    xml     = zabapdoc_cl_adoc_einv=>write( invoice = zcl_einvoice_sample=>invoice( )
                                             profile = zabapdoc_cl_adoc_einv=>profiles-en16931 )
    profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).
```

| Parameter | Meaning |
| --- | --- |
| `xml` | The XML, CII or UBL, as an `xstring` - read as [Reading](./reading) says |
| `profile` | A constant of `profiles` (`EN 16931`, `XRECHNUNG`, `MINIMUM`, `BASIC WL`, `BASIC`, `EXTENDED`), case-insensitive. Empty: the profile the specification identifier (`BT-24`) of the file names - a profile of ZUGFeRD by its identifier (see [Creating](./creating#syntaxes-and-profiles)), `XRECHNUNG` when it contains `xrechnung`, else `EN 16931` |

`validate( )` raises `zabapdoc_cx_adoc_einv_error` when the XML cannot be read and when the profile is none of the six.

## Validating data

`zabapdoc_cl_adoc_einv=>validate_invoice( )` runs the same rules on an invoice held as data, before anything is written:

```abap
DATA(ls_invoice) = zcl_einvoice_sample=>invoice( ).
ls_invoice-type_code = zabapdoc_cl_adoc_einv=>type_codes-invoice.

" no finding
DATA(lt_finding) = zabapdoc_cl_adoc_einv=>validate_invoice( invoice = ls_invoice
                                                             profile = zabapdoc_cl_adoc_einv=>profiles-xrechnung ).
```

`profile` is required here. An empty specification identifier (`BT-24`) is taken as the one of the profile, as `write( )` writes it; with `XRECHNUNG` an empty business process (`BT-23`) is then filled too, as `write( )` fills it. The type code is not filled in: an empty one is reported (`BR-04`, and `BR-DE-17` with `XRECHNUNG`) although `write( )` would write `380`. Fill it, as above, or validate the XML.

An invoice read from an XML has the `BT-24` of its file, so `BT-23` is filled only for data not written yet.

## Which rules run for which profile

| Profile | Rules |
| --- | --- |
| `EN 16931` | The rules of EN 16931 (`zabapdoc_cl_adoc_einv_rule=>check( )`) |
| `XRECHNUNG` | The same, with `BR-CL-21` and `BR-CL-23` graded as warnings, as the validator configuration of XRechnung grades them; and the rules of XRechnung (`zabapdoc_cl_adoc_einv_rule_de=>check( )`) |
| `EXTENDED` | The rules of EN 16931 |
| `BASIC` | The rules of EN 16931; and a warning `NOT-IN-PROFILE` for each filled field the profile has no place for. A rounding amount (`BT-114`) is an error (`BR-CO-16`): the profile has no place for it, so the amount due does not follow from the file |
| `MINIMUM`, `BASIC WL` | Only the warnings `NOT-IN-PROFILE`, and with `BASIC WL` the error `BR-CO-16` for a rounding amount. These profiles have no lines, so they are no invoice in the sense of EN 16931, and its rules are not checked |

With every profile, `validate( )` adds the findings of reading the XML: amounts with more than 2 decimals (see below).

### EN 16931

The rules carry the identifiers of the validation artifacts of CEN, release `validation-1.3.16`:

| Group | What the rules check | Rules |
| --- | --- | --- |
| `BR-n` | What must be there: number, dates, parties, lines, the VAT breakdown, and so on | `BR-01` to `BR-11`, `BR-16` to `BR-21`, `BR-23`, `BR-25`, `BR-27` to `BR-30`, `BR-32`, `BR-33`, `BR-37`, `BR-38`, `BR-42`, `BR-44`, `BR-47`, `BR-49` to `BR-57`, `BR-61` to `BR-65` |
| `BR-CO-n` | Conditions and calculations: the totals against the lines, the VAT breakdown against its amounts | `BR-CO-03`, `-04`, `-09` to `-26` |
| `BR-CL-n` | Codes against their lists (`zabapdoc_cl_adoc_einv_code`); an empty code is no finding | `BR-CL-01`, `-03` to `-08`, `-10`, `-11`, `-13` to `-26` |
| `BR-S`, `BR-Z`, `BR-E`, `BR-AE`, `BR-IC`, `BR-G`, `BR-O`, `BR-AF`, `BR-AG` | The VAT rules of each category: S, Z, E, AE, K, G, O, L and M | `01` to `10` each; also `BR-IC-11`, `-12` and `BR-O-11` to `-14` |
| `BR-B` | Split payment | `BR-B-01`, `-02` |

Some of them only the XML can break, so `validate( )` finds them and `validate_invoice( )` cannot: a VAT category of another tax scheme (`BR-32`, `BR-37`, `BR-47`, `BR-CO-04`), an empty period (`BR-CO-19`, `BR-CO-20`), a UBL amount without a currency (`BR-CL-03`), a date in CII that is none (`CII-DT-097`), and a text the XML schema does not take as a number or, in UBL, as a date (`XML-SCHEMA`).

The calculations (`BR-CO-10` to `BR-CO-17`) compare to the cent. `BR-CO-17` rounds the taxable amount times the rate half away from zero, as `calculate( )` does.

Graded as the reference validator grades:

- The tax amount of a VAT breakdown row (`BR-CO-17`, `BR-S-09`, `BR-AF-09`, `BR-AG-09`) is an error only when it is one unit of the currency or more away from the rounded product, and a warning when it is off by less.
- `BR-CO-25` (an amount due needs a due date or payment terms) is a warning.

### XRechnung

The rules the validator configuration for XRechnung 3.0.2 (release 2026-08-31) checks beyond EN 16931, with the identifiers it gives them:

| Rules | Severity |
| --- | --- |
| `BR-DE-1` to `BR-DE-11`, `BR-DE-15`, `-16`, `-18`, `-22`, `-23-a`, `-23-b`, `-24-a`, `-24-b`, `-25-a`, `-25-b`, `-30`, `-31`, `BR-TMP-2` | Error |
| `BR-DE-17`, `-19`, `-20`, `-21`, `-26`, `-27`, `-28` | Warning |
| `BR-DE-TMP-32` | Warning (the configuration calls it information; a finding has two severities) |
| `PEPPOL-EN16931-R001`, `-R005`, `-R010`, `-R020`, `-R040`, `-R041`, `-R042`, `-R046`, `-R055`, `-R061`, `-R110`, `-R111`, `-R121`, `-R130` | Error |
| `PEPPOL-EN16931-R120` | Warning |

### The profiles of ZUGFeRD

`MINIMUM`, `BASIC WL` and `BASIC` have no place for a part of the invoice, and `write( )` leaves that part out (see [Creating](./creating#the-profiles-of-zugferd)). `validate_invoice( )` tells it before anything is written, as one warning per path that [`left_out( )`](/reference/abap-einvoice/zabapdoc_cl_adoc_einv_cii) of `zabapdoc_cl_adoc_einv_cii` returns:

```abap
DATA(ls_invoice) = zcl_einvoice_sample=>invoice( ).
ls_invoice-type_code = zabapdoc_cl_adoc_einv=>type_codes-invoice.

" one warning NOT-IN-PROFILE: BASIC has no place for the contact of the seller
DATA(lt_finding) = zabapdoc_cl_adoc_einv=>validate_invoice( invoice = ls_invoice
                                                             profile = zabapdoc_cl_adoc_einv=>profiles-basic ).
```

The `text` of the finding names the path in the XML:

```text
SupplyChainTradeTransaction/ApplicableHeaderTradeAgreement/SellerTradeParty/DefinedTradeContact has no place in the profile BASIC, it is left out
```

A warning leaves the invoice valid; it says that the file holds less than the data. The XML written in a subset does not hold what was left out, so `validate( )` of that file has nothing to warn about. A file whose `BT-24` names `MINIMUM` or `BASIC WL` is checked against no rule of EN 16931 when no profile is given; with `profile = profiles-en16931` the rules of EN 16931 run on it and find, for one, that it has no line (`BR-16`).

### Amounts with more than 2 decimals

The rules `BR-DEC-n` cannot be broken by data of the model: an amount there has 2 decimals. An XML can break them, so the readers check them as they read (`BR-DEC-01`, `-02`, `-05`, `-06`, `-09` to `-20`, `-23` to `-25`, `-27`, `-28`). Their findings are errors; their `path` is the path of the element in the XML, such as `/CrossIndustryInvoice/SupplyChainTradeTransaction/ApplicableHeaderTradeSettlement/SpecifiedTradeSettlementHeaderMonetarySummation/DuePayableAmount`.

## Rules that are not checked

- **Held by the model.** A number of the model is never missing, and a period without a date is no period. So for data of the model the rules that ask for an amount, quantity, price or rate to be there (such as `BR-12` to `BR-15` and `BR-26`) have no check; in an XML the readers report a required number that is missing. `BR-CO-19` and `BR-CO-20` have no check; nor do `BR-DE-14`, `BR-TMP-3`, `BR-TMP-4` and `BR-TMP-5` of XRechnung.
- **Not decidable on data.** `BR-CO-05` to `BR-CO-08` ask that the reason code and the reason text of an allowance or charge mean the same - no program can tell.
- **Only an XML can break them, and the writers never do**: `BR-TMP-7`, `PEPPOL-EN16931-R008`, `-R043`, `-R044`, `-R053`, `-R054`, `-R101`.
- **The extension and the CVD of XRechnung** (`BR-DEX-*`, `BR-DE-CVD-*`): their specification identifiers are no profile of the library.
- **The rules of `MINIMUM` and `BASIC WL` themselves**: the Schematron of these profiles is not translated. In the library's workflow Mustang checks the files of these profiles against them.
- **The fields `EXTENDED` adds**: the model does not hold them, so no rule about them is checked; `EXTENDED` gets the rules of EN 16931.
- `BR-CL-03` has no check of its own: `BR-CL-04` and `BR-CL-05` check the currencies of the amounts.

## How close it is to the reference validator

The rules are written from the standard by the library itself; they are not a translation of the Schematron files of CEN. To see where they decide otherwise, a script of the library validates the public test instances - the XRechnung test suite `v2026-08-31` and the ZUGFeRD corpus - with `validate( )` and with the KoSIT validator, and compares the verdicts. Its `AGENTS.md` records **95 of 95** instances with the same verdict. In one instance, both invalid, different rules fire: for empty `CountryID` elements the validator reports `BR-CL-14` and `PEPPOL-EN16931-R008`, the library `BR-09` and `BR-11` - an empty element is no value in the model.

An empty table from `validate( )` says that the invoice breaks none of the rules above. It is no assurance that the invoice meets the law: whoever issues an invoice checks that.
