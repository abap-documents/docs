---
title: abap-pdf
---

# Overview

abap-pdf writes PDF files in plain ABAP: you describe a form once as an ABAP class, fill its attributes and get the file back as an `xstring` - without Adobe Document Services, Smart Forms or the spool.

## The shortest form that prints

A form is a class. Its public attributes are the data the form prints, and its method `get( )` returns the layout as text:

```abap
CLASS zcl_delivery_note DEFINITION PUBLIC FINAL CREATE PUBLIC.

  PUBLIC SECTION.
    INTERFACES zabapdoc_if_adoc_pdf_data.

    TYPES:
      BEGIN OF ty_s_item,
        posnr TYPE i,
        matnr TYPE string,
        arktx TYPE string,
        lfimg TYPE p LENGTH 8 DECIMALS 2,
        meins TYPE string,
      END OF ty_s_item.
    TYPES ty_t_item TYPE STANDARD TABLE OF ty_s_item WITH DEFAULT KEY.

    DATA vbeln   TYPE string.
    DATA name    TYPE string.
    DATA t_items TYPE ty_t_item.

ENDCLASS.

CLASS zcl_delivery_note IMPLEMENTATION.

  METHOD zabapdoc_if_adoc_pdf_data~get.

    result = `<form version="1"><TITLE>Delivery note</TITLE><FORMAT>A4</FORMAT>` &&
             `<MARGIN_LEFT>20</MARGIN_LEFT><MARGIN_TOP>20</MARGIN_TOP>` &&
             `<MARGIN_RIGHT>20</MARGIN_RIGHT><MARGIN_BOTTOM>20</MARGIN_BOTTOM>` &&
             `<HEADER>Delivery note {VBELN}</HEADER><FOOTER>Page {page} of {pages}</FOOTER>` &&
             `<T_ELEMENT>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Delivery note {VBELN}</TEXT>` &&
             `<FONT>Helvetica-Bold</FONT><SIZE>16</SIZE></item>` &&
             `<item><TYPE>SPACE</TYPE><H>4</H></item>` &&
             `<item><TYPE>TEXT</TYPE><TEXT>Dear {NAME}, we deliver the following items.</TEXT></item>` &&
             `<item><TYPE>SPACE</TYPE><H>4</H></item>` &&
             `<item><TYPE>TABLE</TYPE><SOURCE>T_ITEMS</SOURCE><T_COLUMN>` &&
             `<item><NAME>POSNR</NAME><TITLE>Item</TITLE><WIDTH>15</WIDTH><ALIGN>R</ALIGN></item>` &&
             `<item><NAME>MATNR</NAME><TITLE>Material</TITLE><WIDTH>30</WIDTH></item>` &&
             `<item><NAME>ARKTX</NAME><TITLE>Description</TITLE></item>` &&
             `<item><NAME>LFIMG</NAME><TITLE>Quantity</TITLE><WIDTH>25</WIDTH><ALIGN>R</ALIGN></item>` &&
             `<item><NAME>MEINS</NAME><TITLE>Unit</TITLE><WIDTH>15</WIDTH></item>` &&
             `</T_COLUMN></item></T_ELEMENT></form>`.

  ENDMETHOD.

ENDCLASS.
```

Fill the attributes and make one call:

<!-- picture: img/delivery-note.png from lv_pdf -->
```abap
DATA(lo_form) = NEW zcl_delivery_note( ).
lo_form->vbeln = `80004711`.
lo_form->name  = `ACME GmbH`.
lo_form->t_items = VALUE #(
  ( posnr = 10 matnr = `M-01` arktx = `Pump` lfimg = 12 meins = `PC` )
  ( posnr = 20 matnr = `M-02` arktx = `Hose, 5 m` lfimg = 3 meins = `PC` ) ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>print( lo_form ).
```

`lv_pdf` holds the bytes of the PDF file - to download, to mail, to store or to send to a printer:

![The delivery note: the header line, the headline, the text with the name filled in, a table of two items and the page number in the footer](./img/delivery-note.png)

Nobody has to write the text of `get( )` by hand: the [editor](./editor) draws the form and writes the class. What the text holds is on [A form is a class](./form-class).

## What is in the box

- Texts that wrap, justified text, bold, italic and colored words, placeholders with the user's date and number format - [Texts](./texts)
- Tables over several pages with their header row repeated, sums, subtotals and carry-over - [Tables](./tables)
- Headers and footers with page numbers, a header of its own on the first page - [Headers, footers and page numbers](./headers-footers)
- One form in several languages - [Printing](./printing)
- Images (PNG, JPEG, SVG drawn as lines), the standard fonts, embedded TrueType fonts and a built-in font for the Latin languages of Europe - [Images and fonts](./images-fonts)
- Barcodes: Code 128, GS1-128, EAN-13, QR, Data Matrix - [Barcodes](./barcodes)
- PDF/A-3b without a font file of your own, attachments, and reading the attachments of a PDF - [PDF/A and attachments](./pdfa-attachments); ZUGFeRD / Factur-X files, written and read - [ZUGFeRD files](./zugferd)

## Where it runs

The classes use no SAP API of their own: everything that depends on the system (the user's date format, compression, hashes) goes through one context class that comes with the library. `main` is for ABAP Cloud and Standard ABAP from 7.50 on, the branch `702` for older releases - see [Releases](/get-started/releases). abapGit installs the library in one pull, with no other library needed - see [Installation](/get-started/).

The classes are checked by abaplint for ABAP Cloud and for Standard ABAP 7.50, and by unit tests that run transpiled to JavaScript - see [How the libraries are tested](/get-started/testing). The pictures on these pages are made the same way: by running the example of the page in the transpiled runtime.

## Renamed in 2026-12

The classes and interfaces were renamed from `zabaputil_<type>_util_` to `zabapdoc_<type>_adoc_`: `zabaputil_cl_util_pdf_form` is now `zabapdoc_cl_adoc_pdf_form`. If you installed an earlier version, pull the new one with abapGit, change your own code to the new names, then delete the old `zabaputil_*_util_pdf*` objects.
