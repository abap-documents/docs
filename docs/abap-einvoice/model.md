# The invoice as data

After this page you know which field of `zabapdoc_cl_adoc_einv=>ty_s_invoice` holds which part of an invoice, and which business term of EN 16931 it stands for.

The invoice is one deep structure. Its fields are named after what they are; the ABAP Doc of each field names its business term (`BT-n`) or business group (`BG-n`), so a finding of [validation](./validating) or an element of the XML can be traced back to a field. The full signature is in the [reference](/reference/abap-einvoice/zabapdoc_cl_adoc_einv).

## A small invoice

```abap
DATA(ls_invoice) = VALUE zabapdoc_cl_adoc_einv=>ty_s_invoice(
  number     = `RE-2027-0002`
  issue_date = `20270201`
  type_code  = zabapdoc_cl_adoc_einv=>type_codes-invoice
  currency   = `EUR`
  seller     = VALUE #( name    = `ACME GmbH`
                        vat_id  = `DE123456789`
                        address = VALUE #( line1 = `Sample Street 1` city = `Berlin`
                                           post_code = `10115` country = `DE` ) )
  buyer      = VALUE #( name    = `Example AG`
                        address = VALUE #( line1 = `Example Lane 2` city = `Hamburg`
                                           post_code = `20095` country = `DE` ) )
  t_line     = VALUE #( ( id = `1` name = `Service hours` quantity = 8 unit = `HUR` net_price = `95.00`
                          vat_category = `S` vat_rate = 19 ) ) ).

" the line amount, the VAT breakdown and the totals
ls_invoice = zabapdoc_cl_adoc_einv=>calculate( ls_invoice ).
```

An optional field you leave empty is written as no element at all. Which fields an invoice must have is decided by the rules, not by the structure: [Validating](./validating) reports what is missing.

The profiles `MINIMUM`, `BASIC WL` and `BASIC` of ZUGFeRD have no place for some fields: `write( )` leaves them out, see [Creating](./creating#the-profiles-of-zugferd). An invoice with many fields filled is `zabapdoc_cl_adoc_einv_demo=>invoice( )` - see [the sample invoice](/abap-einvoice/#a-sample-invoice-to-try).

## The types of values

| Type | Holds | ABAP type |
| --- | --- | --- |
| `ty_amount` | An amount | `p LENGTH 16 DECIMALS 2` |
| `ty_quantity` | A quantity | `p LENGTH 16 DECIMALS 6` |
| `ty_price` | A unit price | `p LENGTH 16 DECIMALS 6` |
| `ty_percent` | A VAT rate, the percentage of an allowance or a charge | `p LENGTH 8 DECIMALS 2` |
| `d` | A date | `d` |
| `string` | Texts, codes and identifiers | `string` |

There is no `decfloat`: the same types work on the branch `702` (see [Releases](/get-started/releases)). An amount holds exactly 2 decimals, so an amount of the model can never break the decimal rules of EN 16931; the readers check those when they read XML.

Two structures come up in many places:

| Type | Components | Used for |
| --- | --- | --- |
| `ty_s_id` | `id`, `scheme` | An identifier and the identifier of its scheme (`BT-n` and `BT-n-1`) |
| `ty_t_id` | Rows of `ty_s_id` | Several identifiers of a party |

## The header

| Field | Term | Meaning |
| --- | --- | --- |
| `number` | BT-1 | Invoice number |
| `issue_date` | BT-2 | Invoice issue date |
| `type_code` | BT-3 | Invoice type code: `type_codes-invoice` (`380`), `type_codes-credit_note` (`381`), `type_codes-corrected` (`384`) or `type_codes-self_billed` (`389`); empty is written as `380` |
| `currency` | BT-5 | Invoice currency code (`EUR`) |
| `tax_currency` | BT-6 | VAT accounting currency code, when VAT is accounted in another currency |
| `tax_point_date` | BT-7 | Value added tax point date |
| `tax_point_code` | BT-8 | Value added tax point date code, with the codes of CII (`5`, `29`, `72`) |
| `due_date` | BT-9 | Payment due date |
| `period_start`, `period_end` | BT-73, BT-74 (BG-14) | Invoicing period |
| `business_process` | BT-23 (BG-2) | Business process type |
| `specification_id` | BT-24 (BG-2) | Specification identifier; `write( )` takes it from the profile, `read( )` returns the one of the file |
| `t_note` | BG-1 | Invoice notes: `subject_code` (BT-21), `text` (BT-22) |

## The references

| Field | Term | Meaning |
| --- | --- | --- |
| `buyer_reference` | BT-10 | Buyer reference; XRechnung asks for it (rule BR-DE-15) |
| `project_ref` | BT-11 | Project reference |
| `contract_ref` | BT-12 | Contract reference |
| `order_ref` | BT-13 | Purchase order reference |
| `sales_order_ref` | BT-14 | Sales order reference |
| `receiving_advice_ref` | BT-15 | Receiving advice reference |
| `despatch_advice_ref` | BT-16 | Despatch advice reference |
| `tender_ref` | BT-17 | Tender or lot reference |
| `object_id` | BT-18, BT-18-1 | Invoiced object identifier and its scheme (`ty_s_id`) |
| `accounting_ref` | BT-19 | Buyer accounting reference |
| `t_preceding` | BG-3 | Preceding invoices: `number` (BT-25), `issue_date` (BT-26) - what a credit note refers to |

## The parties

`seller` (BG-4), `buyer` (BG-7), `payee` (BG-10) and `tax_representative` (BG-11) are all of the type `ty_s_party`. A role uses only the fields the standard gives it. Leave a field a role does not have (a trading name of the payee, an address of the payee) empty: the UBL writer leaves these two out, the CII writer writes them.

| Field | Seller | Buyer | Payee | Tax representative | Meaning |
| --- | --- | --- | --- | --- | --- |
| `name` | BT-27 | BT-44 | BT-59 | BT-62 | Name |
| `trading_name` | BT-28 | BT-45 | | | Trading name |
| `t_id` | BT-29, BT-29-1 | BT-46, BT-46-1 | BT-60, BT-60-1 | | Identifiers with their schemes; the seller may have several, buyer and payee one row |
| `legal_id` | BT-30, BT-30-1 | BT-47, BT-47-1 | BT-61, BT-61-1 | | Legal registration identifier and its scheme |
| `vat_id` | BT-31 | BT-48 | | BT-63 | VAT identifier (`DE123456789`) |
| `tax_id` | BT-32 | | | | Tax registration identifier |
| `legal_info` | BT-33 | | | | Additional legal information |
| `electronic_address` | BT-34, BT-34-1 | BT-49, BT-49-1 | | | Electronic address and its scheme (for example scheme `EM`, an e-mail address) |
| `address` | BG-5 | BG-8 | | BG-12 | Postal address, see below |
| `contact` | BG-6 | BG-9 | | | Contact, see below |

`address` is a `ty_s_address`, `contact` a `ty_s_contact`:

| Field | Seller | Buyer | Tax representative | Deliver to | Meaning |
| --- | --- | --- | --- | --- | --- |
| `address-line1` | BT-35 | BT-50 | BT-64 | BT-75 | Address line 1 |
| `address-line2` | BT-36 | BT-51 | BT-65 | BT-76 | Address line 2 |
| `address-line3` | BT-162 | BT-163 | BT-164 | BT-165 | Address line 3 |
| `address-city` | BT-37 | BT-52 | BT-66 | BT-77 | City |
| `address-post_code` | BT-38 | BT-53 | BT-67 | BT-78 | Post code |
| `address-subdivision` | BT-39 | BT-54 | BT-68 | BT-79 | Country subdivision |
| `address-country` | BT-40 | BT-55 | BT-69 | BT-80 | Country code (`DE`) |

| Field | Seller | Buyer | Meaning |
| --- | --- | --- | --- |
| `contact-name` | BT-41 | BT-56 | Contact point |
| `contact-phone` | BT-42 | BT-57 | Telephone number |
| `contact-email` | BT-43 | BT-58 | E-mail address |

## Delivery

`delivery` (BG-13) is a `ty_s_delivery`:

| Field | Term | Meaning |
| --- | --- | --- |
| `delivery-party_name` | BT-70 | Deliver to party name |
| `delivery-location_id` | BT-71, BT-71-1 | Deliver to location identifier and its scheme |
| `delivery-date` | BT-72 | Actual delivery date |
| `delivery-address` | BG-15 | Deliver to address (`ty_s_address`, see above) |

## Payment

`payment` is a `ty_s_payment`: the payment instructions (BG-16) and the payment terms.

| Field | Term | Meaning |
| --- | --- | --- |
| `payment-means_code` | BT-81 | Payment means type code (`58`: SEPA credit transfer) |
| `payment-means_text` | BT-82 | Payment means text |
| `payment-remittance` | BT-83 | Remittance information |
| `payment-t_account` | BG-17 | Credit transfers: `id` (BT-84, the IBAN), `name` (BT-85), `provider_id` (BT-86, the BIC) |
| `payment-card` | BG-18 | Payment card: `number` (BT-87, the primary account number), `holder` (BT-88) |
| `payment-mandate` | BG-19 | Direct debit: `id` (BT-89, mandate reference), `creditor_id` (BT-90), `debited_account` (BT-91) |
| `payment-terms` | BT-20 | Payment terms |

## Allowances and charges

`t_allowance_charge` holds the allowances (BG-20) and charges (BG-21) on document level in one table; the flag `charge` tells them apart.

| Field | Allowance | Charge | Meaning |
| --- | --- | --- | --- |
| `charge` | | | `abap_true`: a charge; `abap_false`: an allowance |
| `amount` | BT-92 | BT-99 | Amount |
| `base_amount` | BT-93 | BT-100 | Base amount |
| `percent` | BT-94 | BT-101 | Percentage |
| `vat_category` | BT-95 | BT-102 | VAT category code |
| `vat_rate` | BT-96 | BT-103 | VAT rate |
| `reason` | BT-97 | BT-104 | Reason |
| `reason_code` | BT-98 | BT-105 | Reason code |

## Totals and VAT breakdown

`totals` (BG-22) is a `ty_s_totals`; `calculate( )` fills all of it except `paid`, `rounding` and `vat_total_tax_currency` - see [The totals](./creating#the-totals).

| Field | Term | Meaning |
| --- | --- | --- |
| `totals-line_total` | BT-106 | Sum of invoice line net amounts |
| `totals-allowance_total` | BT-107 | Sum of allowances on document level |
| `totals-charge_total` | BT-108 | Sum of charges on document level |
| `totals-net_total` | BT-109 | Invoice total amount without VAT |
| `totals-vat_total` | BT-110 | Invoice total VAT amount |
| `totals-vat_total_tax_currency` | BT-111 | Invoice total VAT amount in the VAT accounting currency |
| `totals-gross_total` | BT-112 | Invoice total amount with VAT |
| `totals-paid` | BT-113 | Paid amount |
| `totals-rounding` | BT-114 | Rounding amount |
| `totals-due` | BT-115 | Amount due for payment |

`t_vat` is the VAT breakdown (BG-23), one row per VAT category and rate:

| Field | Term | Meaning |
| --- | --- | --- |
| `taxable_amount` | BT-116 | VAT category taxable amount |
| `tax_amount` | BT-117 | VAT category tax amount |
| `category` | BT-118 | VAT category code (`S`, `Z`, `E`, `AE`, `K`, `G`, `O`, `L`, `M`, `B`) |
| `rate` | BT-119 | VAT category rate |
| `exemption_reason` | BT-120 | VAT exemption reason text |
| `exemption_code` | BT-121 | VAT exemption reason code |

## Attachments

`t_attachment` holds the additional supporting documents (BG-24):

| Field | Term | Meaning |
| --- | --- | --- |
| `id` | BT-122 | Supporting document reference |
| `description` | BT-123 | Supporting document description |
| `uri` | BT-124 | External document location |
| `content` | BT-125 | Attached document, as an `xstring` |
| `mime_code` | BT-125-1 | Attached document MIME code (`application/pdf`) |
| `filename` | BT-125-2 | Attached document filename |

## The lines

`t_line` holds the invoice lines (BG-25), each a `ty_s_line`:

| Field | Term | Meaning |
| --- | --- | --- |
| `id` | BT-126 | Invoice line identifier |
| `note` | BT-127 | Invoice line note |
| `object_id` | BT-128, BT-128-1 | Invoice line object identifier and its scheme |
| `quantity` | BT-129 | Invoiced quantity |
| `unit` | BT-130 | Unit of measure code (`C62` one, `HUR` hour, `H87` piece) |
| `net_amount` | BT-131 | Invoice line net amount; `calculate( )` fills it |
| `order_line_ref` | BT-132 | Referenced purchase order line |
| `accounting_ref` | BT-133 | Invoice line buyer accounting reference |
| `period_start`, `period_end` | BT-134, BT-135 (BG-26) | Invoice line period |
| `t_allowance_charge` | BG-27, BG-28 | Allowances and charges of the line, see below |
| `net_price` | BT-146 (BG-29) | Item net price |
| `price_discount` | BT-147 (BG-29) | Item price discount |
| `gross_price` | BT-148 (BG-29) | Item gross price |
| `price_base_quantity` | BT-149 (BG-29) | Item price base quantity - the price is for this many units |
| `price_base_unit` | BT-150 (BG-29) | Its unit of measure code |
| `vat_category` | BT-151 (BG-30) | Invoiced item VAT category code |
| `vat_rate` | BT-152 (BG-30) | Invoiced item VAT rate |
| `name` | BT-153 (BG-31) | Item name |
| `description` | BT-154 (BG-31) | Item description |
| `seller_item_id` | BT-155 (BG-31) | Item seller's identifier |
| `buyer_item_id` | BT-156 (BG-31) | Item buyer's identifier |
| `standard_id` | BT-157, BT-157-1 (BG-31) | Item standard identifier and its scheme |
| `t_classification` | BT-158 (BG-31) | Item classification identifiers: `id`, `scheme` (BT-158-1), `version` (BT-158-2) |
| `origin_country` | BT-159 (BG-31) | Item country of origin |
| `t_attribute` | BG-32 | Item attributes: `name` (BT-160), `value` (BT-161) |

A line's `t_allowance_charge` has no VAT fields - the line's VAT category and rate hold for it:

| Field | Allowance | Charge | Meaning |
| --- | --- | --- | --- |
| `charge` | | | `abap_true`: a charge (BG-28); `abap_false`: an allowance (BG-27) |
| `amount` | BT-136 | BT-141 | Amount |
| `base_amount` | BT-137 | BT-142 | Base amount |
| `percent` | BT-138 | BT-143 | Percentage |
| `reason` | BT-139 | BT-144 | Reason |
| `reason_code` | BT-140 | BT-145 | Reason code |

## Codes

The code fields take the codes of the lists EN 16931 names - currency (ISO 4217), country (ISO 3166-1 alpha-2), unit of measure (UN/ECE Recommendation 20 and 21), VAT category (UNTDID 5305), document type (UNTDID 1001), payment means (UNTDID 4461), electronic address scheme (EAS), allowance and charge reasons (UNTDID 5189, 7161) and a few more. `zabapdoc_cl_adoc_einv_code=>exists( )` answers whether a code is in a list:

```abap
" abap_true: C62 ("one") is a unit of UN/ECE Recommendation 20
DATA(lv_known) = zabapdoc_cl_adoc_einv_code=>exists( list = zabapdoc_cl_adoc_einv_code=>list-unit
                                                      code = `C62` ).
```

Codes are compared as they are - they are case-sensitive. The values are those of the CEN validation artifacts of the release `zabapdoc_cl_adoc_einv_code=>release` names (`validation-1.3.16`).
