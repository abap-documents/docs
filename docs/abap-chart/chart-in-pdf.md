# A chart in a PDF

A chart of abap-chart can be drawn on a page of [abap-pdf](/abap-pdf/) as lines and fillings - sharp at every zoom, with its texts as real text - either straight onto a page or as the image of a form element.

Both libraries are installed on their own; neither depends on the other. The SVG of a chart uses only the elements and attributes that `zabapdoc_cl_adoc_pdf_svg` of abap-pdf reads, so it goes into the PDF as it is.

## On a page

`zabapdoc_cl_adoc_pdf_svg=>create( )` reads the SVG, and `draw( )` draws it into a box of a page: `x` and `y` are its top left corner, `w` its width in the unit of the document; the height follows from the picture.

<!-- picture: img/chart-in-pdf.png from lv_pdf crop dpi 90 -->
```abap
TYPES: BEGIN OF ty_s_revenue,
         quarter TYPE string,
         acme    TYPE p LENGTH 15 DECIMALS 2,
         example TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_revenue.
DATA lt_revenue TYPE STANDARD TABLE OF ty_s_revenue WITH EMPTY KEY.

lt_revenue = VALUE #( ( quarter = `Q1` acme = `1200.50` example = `980.00` )
                      ( quarter = `Q2` acme = `1430.00` example = `1105.25` )
                      ( quarter = `Q3` acme = `1310.75` example = `1240.00` )
                      ( quarter = `Q4` acme = `1625.00` example = `1390.50` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_revenue
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `QUARTER`
                    t_series = VALUE #( ( field = `ACME`    label = `ACME GmbH` )
                                        ( field = `EXAMPLE` label = `Example AG` ) )
                    title    = `Revenue per quarter`
                    y_title  = `EUR`
                    format   = VALUE #( group = `.` decimal = `,` ) ) ).

DATA(lo_pdf) = zabapdoc_cl_adoc_pdf=>create( unit = `mm` ).
DATA(lo_page) = lo_pdf->add_page( ).
zabapdoc_cl_adoc_pdf_svg=>create( lv_svg )->draw( pdf  = lo_pdf
                                                   page = lo_page
                                                   x    = 20
                                                   y    = 40
                                                   w    = 170 ).
DATA(lv_pdf) = lo_pdf->render( ).
```

![The bar chart of revenue per quarter on an A4 page, cropped to what is printed](./img/chart-in-pdf.png)

The picture is the PDF page, rendered and cropped to what is printed. The chart keeps the proportions of its `width` and `height`: 640 x 400 pixels drawn 170 mm wide are 106.25 mm high.

## As the image of a form element

A form of abap-pdf takes an SVG file wherever it takes a picture: the `image` of an element of type `zabapdoc_cl_adoc_pdf_form=>cs_type-image`, as bytes. abap-pdf draws it as lines and fillings, not as an image. The SVG is a string, so it is converted to UTF-8 first:

<!-- picture: img/chart-in-form.png from lv_pdf crop dpi 90 -->
```abap
TYPES: BEGIN OF ty_s_stock,
         warehouse TYPE string,
         pallets   TYPE i,
       END OF ty_s_stock.
DATA lt_stock TYPE STANDARD TABLE OF ty_s_stock WITH EMPTY KEY.

lt_stock = VALUE #( ( warehouse = `Hamburg` pallets = 495 )
                    ( warehouse = `Leipzig` pallets = 365 )
                    ( warehouse = `Cologne` pallets = 295 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_stock
  config = VALUE #( type       = zabapdoc_cl_adoc_chart=>type-bar
                    category   = `WAREHOUSE`
                    t_series   = VALUE #( ( field = `PALLETS` label = `Pallets` ) )
                    horizontal = abap_true
                    title      = `Pallets in stock`
                    height     = 240 ) ).

DATA(ls_form) = VALUE zabapdoc_cl_adoc_pdf_form=>ty_s_form(
  format   = `A4`
  t_element = VALUE #(
    ( type = zabapdoc_cl_adoc_pdf_form=>cs_type-text
      text = `Stock report of ACME GmbH`
      size = 14 )
    ( type  = zabapdoc_cl_adoc_pdf_form=>cs_type-image
      w     = 150
      image = cl_abap_codepage=>convert_to( lv_svg ) ) ) ).

DATA(lv_pdf) = zabapdoc_cl_adoc_pdf_form=>render( ls_form ).
```

![A PDF page with the heading "Stock report of ACME GmbH" and below it the horizontal bar chart of pallets per warehouse](./img/chart-in-form.png)

In the flow of a form, an element of type image is as wide as `w` (in millimeters) and as high as the proportions of the picture make it. A form can also take the bytes from a component of its data, named in `source`, so a chart made for each print goes into the data like any other value. [The abap-pdf chapter](/abap-pdf/) describes forms.

`cl_abap_codepage=>convert_to( )` is Standard ABAP; in ABAP Cloud, `cl_abap_conv_codepage=>create_out( )->convert( )` does the same.

## What to look out for

- **Texts are drawn in Helvetica.** abap-pdf draws the texts of an SVG in Helvetica unless you pass another `font` to `draw( )` - Helvetica is the font abap-chart measures its texts in, so the labels fit as they were placed.
- **Nothing is lost.** `zabapdoc_cl_adoc_pdf_svg->skipped( )` names what a picture has that abap-pdf does not draw (gradients, clip paths, masks, filters, patterns, images, `use`, style sheets); for a chart of abap-chart the list is empty, as the library writes none of them.
- **A donut keeps its hole.** abap-pdf fills a path by the nonzero rule only; abap-chart draws a whole ring as the outer circle clockwise and the inner circle the other way round, so the hole stays empty under that rule.
- **How the subset is kept.** abap-chart lists the elements and attributes abap-pdf reads in its `AGENTS.md`, and a workflow of the library rejects every sample chart that leaves that list. The same workflow places every sample chart - of all six types - on an A4 page with `zabapdoc_cl_adoc_pdf_svg`, with abap-pdf at a commit the workflow pins, and fails when abap-pdf raises or `skipped( )` names anything. An element abap-pdf does not know at all it ignores without naming it, so the check of the subset comes first. The pictures on this page are made by running the examples above under the transpiler, with both libraries at the commits this site pins.
