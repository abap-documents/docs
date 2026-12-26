# Images in a template

After this page you can mark a picture of a Word template with a placeholder such as `{LOGO}` and have `fill( )` replace it with a PNG or a JPEG from the data - once, or once per row of a table.

## A logo from the data

In Word, insert any picture as a stand-in, give it the size the image should have, and set its alternative text (Alt Text) to `{LOGO}`.
`fill( )` replaces that picture with the image in the component `LOGO` of the data - an `xstring` that holds a PNG or a JPEG:

<!-- picture: img/logo.txt from lv_result -->
```abap
TYPES:
  BEGIN OF ty_s_letter,
    logo TYPE xstring,
  END OF ty_s_letter.

" the template: a picture whose alternative text is {LOGO} - in Word, typed into Alt Text
DATA(lo_template) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>create( )->paragraph( `Order confirmation`
    )->image( content = CONV xstring( `89504E470D0A1A0A0000000D4948445200000004000000020802000000F0CAEA34`
                                   && `000000104944415478DA633821A701470CC81C0072CA0871CCEC70D7`
                                   && `0000000049454E44AE426082` )
              width   = 40 )->render( ) ).
lo_template->set_text( name = `word/document.xml`
                       text = replace( val  = lo_template->get_text( `word/document.xml` )
                                       sub  = `name="Picture 1"`
                                       with = `name="Picture 1" descr="{LOGO}"` ) ).

" the data: a blue PNG of 2 x 2 pixels as the logo of ACME GmbH
DATA(ls_letter) = VALUE ty_s_letter(
  logo = CONV xstring( `89504E470D0A1A0A0000000D4948445200000002000000020802000000FDD49A73`
                    && `000000104944415478DA6310B13901440C100A001BDE04615A02CC2D0000000049454E44AE426082` ) ).

DATA(lv_docx) = zabapdoc_cl_adoc_docx=>fill( template = lo_template->render( )
                                              data     = ls_letter ).

" what the result holds: the picture, and the relationships of the main document
DATA(lo_result) = zabapdoc_cl_adoc_docx_pkg=>load( lv_docx ).
DATA(lv_xml) = lo_result->get_text( `word/document.xml` ).
DATA(lv_result) = substring_before( val = substring_after( val = lv_xml
                                                           sub = `<w:r><w:drawing>` )
                                    sub = `</w:drawing>` ) && |\n|.
LOOP AT lo_result->rels( `word/document.xml` ) INTO DATA(ls_rel) WHERE type CS `/image`.
  lv_result = |{ lv_result }{ ls_rel-id } -> { ls_rel-part }\n|.
ENDLOOP.
```

The template is built with [`create( )`](./without-template) here, so that the example runs without a file; its picture is a red PNG of 4 x 2 pixels, shown 40 mm wide.
Its alternative text is written into the main document as the attribute `descr` of the picture - where Word stores what you type into Alt Text.

`lv_result` is then the picture of the filled document and the image relationships of its main document:

```text
<wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="1440000" cy="720000"/><wp:docPr id="1" name="Picture 1" descr=""/><a:graphic><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic><pic:nvPicPr><pic:cNvPr id="0" name="image1"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId2"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1440000" cy="720000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline>
rIdImage1 -> word/media/image1.png
rId2 -> word/media/image_filled1.png
```

The picture points to a new part, `word/media/image_filled1.png`, which holds the bytes of `LOGO`.
Its size (`wp:extent`, 40 x 20 mm) and everything else about it stay as the template has them, and its alternative text is emptied.
The image of the template stays in the package with its relationship, but no picture shows it any more.

## How a picture is replaced

| The value of `NAME` | What happens to the picture |
| --- | --- |
| An `xstring` that starts like a PNG or a JPEG | It shows the image, in the size of the picture in the template |
| An initial `xstring` | It is removed - and the run that held it, when the run held nothing else |
| An `xstring` of any other format (GIF, SVG, BMP) | It stays as it is, and `missing( )` lists `{NAME}` |
| Not an `xstring` (a text, a number), or no component `NAME` | It stays as it is, and `missing( )` lists `{NAME}` |

The format is told by the first bytes of the value, not by a file name: a PNG starts with `89 50 4E 47 0D 0A 1A 0A`, a JPEG with `FF D8 FF`.
The image is shown in the size of the picture in the template; abap-docx does not read the size of the image, so give the stand-in the proportions of the images it will show.
The name follows the rules of a value: `{CUSTOMER-LOGO}` is the component `LOGO` of the structure `CUSTOMER`.
See [Filling a template](./filling#a-name-the-data-has-no-component-for) for `missing( )`.

## An image per row

A picture inside a [repeat](./repeats-conditions) gets the image of each row; inside it, the name is looked up in the row first, then in the data around it.
Every row gets a part of its own, also when two rows hold the same bytes:

<!-- picture: img/image-rows.txt from lv_result -->
```abap
TYPES:
  BEGIN OF ty_s_item,
    matnr TYPE string,
    image TYPE xstring,
  END OF ty_s_item,
  ty_t_item TYPE STANDARD TABLE OF ty_s_item WITH EMPTY KEY,
  BEGIN OF ty_s_catalog,
    t_items TYPE ty_t_item,
  END OF ty_s_catalog.

" a paragraph with {MATNR}, then a picture with the alternative text {IMAGE}, repeated per item
DATA(lo_template) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>create( )->paragraph( `{#T_ITEMS}`
    )->paragraph( `{MATNR}`
    )->image( content = CONV xstring( `89504E470D0A1A0A0000000D4948445200000004000000020802000000F0CAEA34`
                                   && `000000104944415478DA633821A701470CC81C0072CA0871CCEC70D7`
                                   && `0000000049454E44AE426082` )
              width   = 30
    )->paragraph( `{/T_ITEMS}` )->render( ) ).
lo_template->set_text( name = `word/document.xml`
                       text = replace( val  = lo_template->get_text( `word/document.xml` )
                                       sub  = `name="Picture 1"`
                                       with = `name="Picture 1" descr="{IMAGE}"` ) ).

DATA(lv_green) = CONV xstring( `89504E470D0A1A0A0000000D4948445200000003000000030802000000D94A22E8`
                            && `000000104944415478DA63905B6003410C58580082E608CB537FF97E0000000049454E44AE426082` ).
DATA(ls_catalog) = VALUE ty_s_catalog( t_items = VALUE #( ( matnr = `A-100` image = lv_green )
                                                          ( matnr = `B-200` )
                                                          ( matnr = `C-300` image = lv_green ) ) ).

DATA(lo_result) = zabapdoc_cl_adoc_docx_pkg=>load(
  zabapdoc_cl_adoc_docx=>fill( template = lo_template->render( )
                                data     = ls_catalog ) ).

" the body, every picture shortened to [picture]; then the image relationships
DATA(lv_result) = substring_before( val = substring_after( val = lo_result->get_text( `word/document.xml` )
                                                           sub = `<w:body>` )
                                    sub = `<w:sectPr>` ).
WHILE lv_result CS `<w:drawing>`.
  lv_result = substring_before( val = lv_result
                                sub = `<w:drawing>` ) && `[picture]` && substring_after( val = lv_result
                                                                                         sub = `</w:drawing>` ).
ENDWHILE.
lv_result = lv_result && |\n|.
LOOP AT lo_result->rels( `word/document.xml` ) INTO DATA(ls_rel) WHERE type CS `/image`.
  lv_result = |{ lv_result }{ ls_rel-id } -> { ls_rel-part }\n|.
ENDLOOP.
```

`lv_result` is then the body of the result, each picture shortened to `[picture]`, and the image relationships of the main document:

```text
<w:p><w:r><w:t xml:space="preserve">A-100</w:t></w:r></w:p><w:p><w:r>[picture]</w:r></w:p><w:p><w:r><w:t xml:space="preserve">B-200</w:t></w:r></w:p><w:p></w:p><w:p><w:r><w:t xml:space="preserve">C-300</w:t></w:r></w:p><w:p><w:r>[picture]</w:r></w:p>
rIdImage1 -> word/media/image1.png
rId2 -> word/media/image_filled1.png
rId3 -> word/media/image_filled2.png
```

`A-100` and `C-300` each got a part of their own, `image_filled1.png` and `image_filled2.png`, though their bytes are the same.
`B-200` has no image, so its picture is gone with its run, and the paragraph that held it is empty.
The pictures that a repeat copies get drawing ids of their own, so that the document has no id twice - see [Ids that stay unique](./repeats-conditions#ids-that-stay-unique).

## Where pictures are filled

Pictures are filled where text placeholders are: in the body, in headers and footers, in footnotes and endnotes, and in text boxes in any of these.
The image goes into a part beside the part it is shown in - `word/media/` for the body and for a header or footer of the folder `word/`.

A picture is filled when it is a DrawingML picture (`w:drawing`).
Pictures in the older VML form (`v:imagedata`) are not filled.
The alternative text has to be the placeholder and nothing else; blanks around it are ignored.
A marker of a repeat or a condition (`{#NAME}`, `{?NAME}`) as alternative text does nothing.

[`placeholders( )`](./writing-templates#listing-the-placeholders-of-a-template) lists the pictures of a template with the kind `image`.

## What the unit tests cover

The unit tests of abap-docx fill a template written by hand as XML, with a JPEG as logo and three rows - a PNG, none, a JPEG - and check the new parts, their relationships and content types, the size, the emptied alternative text, the removed picture and the drawing ids - and that a GIF, a text and a missing component leave the picture and are listed by `missing( )`.
A workflow of the library validates the filled document against the XML schemas of ECMA-376 and converts it to PDF with LibreOffice; how the picture looks on a page is not compared.
