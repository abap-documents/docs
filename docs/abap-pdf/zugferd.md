# ZUGFeRD files

After this page you can turn the PDF of an invoice into a ZUGFeRD / Factur-X file - a PDF/A-3b a person reads, with the invoice as CII XML embedded for a program to read - and take the XML out of such a file you received.

`attach_invoice( )` of the document does the PDF part: it makes the file PDF/A-3b, attaches the XML and writes the metadata that say what the file is. **The XML itself is not made by abap-pdf** - it attaches what it is given, and nothing checks it.

## The shortest file

```abap
CLASS zcl_zugferd_invoice DEFINITION PUBLIC FINAL CREATE PUBLIC.
  PUBLIC SECTION.
    "! @parameter xml | the invoice as CII XML, level EN 16931
    CLASS-METHODS render
      IMPORTING
        xml           TYPE xstring
      RETURNING
        VALUE(result) TYPE xstring.
ENDCLASS.

CLASS zcl_zugferd_invoice IMPLEMENTATION.
  METHOD render.
    DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
    ls_form-title = `Invoice RE-2027-0001`.
    ls_form-pdfa = abap_true.
    ls_form-fallback_font = zabaputil_cl_util_pdf_font_emb=>regular( ).
    ls_form-t_element = VALUE #(
      ( type = zabaputil_cl_util_pdf_form=>cs_type-text size = 14 text = `Invoice RE-2027-0001` )
      ( type = zabaputil_cl_util_pdf_form=>cs_type-text text = `ACME GmbH to Example AG` ) ).

    DATA(lo_pdf) = zabaputil_cl_util_pdf_form=>build( ls_form ).
    lo_pdf->attach_invoice( xml   = xml
                            level = `EN 16931` ).
    result = lo_pdf->render( ).
  ENDMETHOD.
ENDCLASS.
```

`build( )` returns the document of the form, `attach_invoice( )` is a method of that document, `render( )` writes the file.

**The form must be PDF/A** (`pdfa` and a `fallback_font`): `attach_invoice( )` switches the document to PDF/A-3b, and then `render( )` raises for a standard font. A form without `pdfa` uses the standard fonts - see [PDF/A and attachments](./pdfa-attachments). The [built-in font](./images-fonts#the-built-in-font) `zabaputil_cl_util_pdf_font_emb=>regular( )` has the Latin languages of Europe and the euro sign; an invoice in another script needs a font file of your own as `fallback_font`.

## The levels

`level` says which profile of ZUGFeRD 2 / Factur-X 1.0 the XML follows. It decides the file name, the relationship of the attachment, and what the metadata say:

| `level` | Attached as | `AFRelationship` |
| --- | --- | --- |
| `MINIMUM` | `factur-x.xml` | `Data` |
| `BASIC WL` | `factur-x.xml` | `Data` |
| `BASIC` | `factur-x.xml` | `Alternative` |
| `EN 16931` (the default) | `factur-x.xml` | `Alternative` |
| `EXTENDED` | `factur-x.xml` | `Alternative` |
| `XRECHNUNG` | `xrechnung.xml` | `Alternative` |

MINIMUM and BASIC WL are no full invoice - their XML is data beside the document. From BASIC on the XML is the same invoice once more. `file_name` sets another name; any other `level` raises `zabaputil_cx_util_pdf_error`. The level is not case-sensitive.

`attach_invoice( )` writes:

- PDF/A-3b, as `set_pdfa( )` does;
- the XML as an attachment of the media type `text/xml`, described as `Factur-X invoice`;
- two descriptions in the XMP metadata: the Factur-X properties (`DocumentType` `INVOICE`, `DocumentFileName`, `Version` `1.0`, `ConformanceLevel` - the level), and the PDF/A extension schema that declares them.

## Where the XML comes from

abap-pdf attaches the XML; it does not write it. [abap-einvoice](/abap-einvoice/) writes an invoice as CII XML. At the commit this site documents, its `zabaputil_cl_util_einv=>write( )` writes all six profiles in CII; MINIMUM, BASIC WL and BASIC leave out what their schema has no place for - see [Creating](/abap-einvoice/creating). The `profile` of `write( )` and the `level` of `attach_invoice( )` are the same text, so every pair fits:

| abap-einvoice `profile` (syntax `CII`) | abap-pdf `level` |
| --- | --- |
| `MINIMUM` | `MINIMUM` |
| `BASIC WL` | `BASIC WL` |
| `BASIC` | `BASIC` |
| `EN 16931` | `EN 16931` |
| `EXTENDED` | `EXTENDED` |
| `XRECHNUNG` | `XRECHNUNG` |

The two libraries are installed separately and do not know each other; your code passes the XML from one to the other:

<!-- picture: img/zugferd-invoice.png from lv_pdf crop dpi 72 -->
```abap
" the invoice as data, its amounts worked out
DATA(ls_invoice) = zabaputil_cl_util_einv=>calculate( VALUE #(
  number     = `RE-2027-0001`
  issue_date = `20270115`
  type_code  = zabaputil_cl_util_einv=>type_codes-invoice
  currency   = `EUR`
  seller     = VALUE #( name    = `ACME GmbH`
                        vat_id  = `DE123456789`
                        address = VALUE #( line1 = `Musterstraße 1` city = `Musterstadt`
                                           post_code = `12345` country = `DE` ) )
  buyer      = VALUE #( name    = `Example AG`
                        address = VALUE #( line1 = `Beispielweg 2` city = `Beispielstadt`
                                           post_code = `54321` country = `DE` ) )
  payment    = VALUE #( means_code = `58` )
  t_line     = VALUE #( ( id = `1` name = `Pump` quantity = 12 unit = `C62`
                          net_price = 100 vat_category = `S` vat_rate = 19 ) ) ) ).

" the XML, and what the rules of EN 16931 find in it
DATA(lv_xml) = zabaputil_cl_util_einv=>write( invoice = ls_invoice
                                              syntax  = zabaputil_cl_util_einv=>syntaxes-cii
                                              profile = zabaputil_cl_util_einv=>profiles-en16931 ).
DATA(lt_finding) = zabaputil_cl_util_einv=>validate( xml     = lv_xml
                                                     profile = zabaputil_cl_util_einv=>profiles-en16931 ).

" the PDF a person reads, printed from the same data
DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-title = `Invoice RE-2027-0001`.
ls_form-pdfa = abap_true.
ls_form-fallback_font = zabaputil_cl_util_pdf_font_emb=>regular( ).
ls_form-t_element = VALUE #(
  ( type = zabaputil_cl_util_pdf_form=>cs_type-text size = 14 text = `Invoice {NUMBER}` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-text text = `{SELLER-NAME} to {BUYER-NAME}` )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-table source = `T_LINE`
    t_column = VALUE #( ( name = `NAME` title = `Item` )
                        ( name = `QUANTITY` title = `Quantity` align = `R` )
                        ( name = `NET_AMOUNT` title = `Net` align = `R` ) ) )
  ( type = zabaputil_cl_util_pdf_form=>cs_type-text text = `Total {TOTALS-GROSS_TOTAL} {CURRENCY}` ) ).

DATA(lo_pdf) = zabaputil_cl_util_pdf_form=>build( val  = ls_form
                                                  data = ls_invoice ).
lo_pdf->attach_invoice( xml   = lv_xml
                        level = `EN 16931` ).
DATA(lv_pdf) = lo_pdf->render( ).
```

![The invoice RE-2027-0001 from ACME GmbH to Example AG: a table with one row - Pump, quantity 12.000000, net 1200.00 - and the line "Total 1428.00 EUR"](./img/zugferd-invoice.png)

The quantity has the six decimals of its type in abap-einvoice: a table writes a packed number with all its decimals - see [Tables](./tables).

`lt_finding` is empty when the invoice breaks none of the rules abap-einvoice checks; what they are is the business of [abap-einvoice](/abap-einvoice/). The XML and the printed PDF come from the same data, but nothing compares the two - that they say the same is up to your form.

## Reading a received file

A ZUGFeRD or Factur-X file you received is a PDF with the XML among its attachments. `zabaputil_cl_util_pdf_reader=>attachments( )` takes them out - see [Reading the attachments of a PDF](./pdfa-attachments#reading-the-attachments-of-a-pdf):

```abap
" a received file - here one written a moment ago
DATA(ls_form) = zabaputil_cl_util_pdf_form=>new_form( ).
ls_form-pdfa = abap_true.
ls_form-fallback_font = zabaputil_cl_util_pdf_font_emb=>regular( ).
ls_form-t_element = VALUE #( ( type = zabaputil_cl_util_pdf_form=>cs_type-text text = `Invoice RE-2027-0001` ) ).
DATA(lo_pdf) = zabaputil_cl_util_pdf_form=>build( ls_form ).
" a stand-in for the XML of an invoice - attach_invoice( ) does not check it
lo_pdf->attach_invoice( xml   = cl_abap_codepage=>convert_to( `<CrossIndustryInvoice/>` )
                        level = `MINIMUM` ).
DATA(lv_received) = lo_pdf->render( ).

" the XML of the invoice: the attachment of the media type text/xml
DATA(lt_attachment) = zabaputil_cl_util_pdf_reader=>attachments( lv_received ).
LOOP AT lt_attachment INTO DATA(ls_attachment) WHERE mime = `text/xml`.
  DATA(lv_xml) = ls_attachment-content.
ENDLOOP.
```

`name` is the file name the sender gave the XML - `factur-x.xml` or `xrechnung.xml` in a file of `attach_invoice( )` - and `relationship` says whether the XML is `Data` or an `Alternative` of the document. `content` is the XML byte for byte; nothing checks that it is an invoice. [abap-einvoice](/abap-einvoice/) turns that XML into an ABAP structure with `read( )` - see [Reading](/abap-einvoice/reading).

The library's workflow reads the XML back from its Factur-X file with `attachments( )`, byte for byte; out of band it read a ZUGFeRD file written by Mustang the same way.

## What is checked, and by what

As the library's `AGENTS.md` says:

- **The factur-x reference library** extracts the XML from a file of `attach_invoice( )`, finds it valid against its XSD, and reads the level from the XMP; qpdf reads the file.
- **Mustang**, in the library's workflow `pdf_validate.yaml`, validates a file as a whole: a **MINIMUM** invoice attached to the PDF/A form of that workflow is valid - PDF/A-3b, the XMP of Factur-X, the XML against its schema and the rules of its profile.

That is one file of one level, valid for Mustang. abap-einvoice checks the two libraries together in its workflow `zugferd_pdf`: with abap-pdf at commit `5a9dc00` - one before the commit this site describes, which changed of the classes only the SVG class, for the branch `702` -, it prints a sample invoice of every profile as a PDF/A-3b with the XML attached by `attach_invoice( )`, Mustang has to accept each file and reject one broken on purpose, and the invoice read back with `attachments( )` and abap-einvoice's `read( )` has to be the one that went in - valid for Mustang. Nothing here says that an invoice meets the law or is accepted by its recipient - give your files to a validator and to the people who receive them. See [Testing](/get-started/testing).

## What is not supported

- Other document types than an invoice: `DocumentType` is always `INVOICE`.
- Checking the XML: it is attached as it is given - a wrong level, a UBL file or no XML at all are not refused.
