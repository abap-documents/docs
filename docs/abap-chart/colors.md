# Colors

Every series gets a color from a palette - the default one, a palette of your own, or a color you give the series itself.

## The default palette

| Place | Color | From |
| --- | --- | --- |
| 1 | `#004488` dark blue | SRON "high contrast" |
| 2 | `#DDAA33` yellow | SRON "high contrast" |
| 3 | `#BB5566` red | SRON "high contrast" |
| 4 | `#88CCEE` light blue | SRON "muted" |
| 5 | `#117733` green | SRON "muted" |
| 6 | `#882255` wine | SRON "muted" |
| 7 | `#999933` olive | SRON "muted" |
| 8 | `#AA4499` purple | SRON "muted" |

The colors are those of the qualitative schemes of the SRON technical note on color schemes for data (SRON/EPS/TN/09-002). The first three stay apart for the common forms of color blindness and in grayscale print - one dark, one light, one in between; a unit test of the library keeps their gray values 50 or more apart. From the fourth series on the colors stay apart for color-blind readers, but not necessarily in grayscale; line, area and scatter charts add the shape of their markers.

A pie or a donut takes the palette by category, so its slices show the palette in its order:

<!-- picture: img/palette.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_share,
         region TYPE string,
         share  TYPE i,
       END OF ty_s_share.
DATA lt_share TYPE STANDARD TABLE OF ty_s_share WITH EMPTY KEY.

lt_share = VALUE #( ( region = `North` share = 8 )
                    ( region = `East`  share = 8 )
                    ( region = `South` share = 8 )
                    ( region = `West`  share = 8 )
                    ( region = `Alps`  share = 8 )
                    ( region = `Coast` share = 8 )
                    ( region = `Lakes` share = 8 )
                    ( region = `Hills` share = 8 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_share
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-pie
                    category = `REGION`
                    t_series = VALUE #( ( field = `SHARE` ) )
                    title    = `The default palette`
                    height   = 320 ) ).
```

![A pie of eight equal slices in the eight colors of the default palette, clockwise from the top: dark blue, yellow, red, light blue, green, wine, olive and purple](./img/palette.svg)

With more series (or slices) than colors, the palette starts again: the ninth series has the color of the first.

## A palette of your own

`t_color` replaces the default palette as a whole. Its colors are `#RRGGBB` and are used as given, in their order, and repeated when there are more series than colors. A `color` in a series of `t_series` overrides the palette for that one series; the others keep the color of their place.

<!-- picture: img/own-palette.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_budget,
         quarter TYPE string,
         plan    TYPE i,
         actual  TYPE i,
         outlook TYPE i,
       END OF ty_s_budget.
DATA lt_budget TYPE STANDARD TABLE OF ty_s_budget WITH EMPTY KEY.

lt_budget = VALUE #( ( quarter = `Q1` plan = 300 actual = 285 outlook = 290 )
                     ( quarter = `Q2` plan = 320 actual = 340 outlook = 330 )
                     ( quarter = `Q3` plan = 310 actual = 295 outlook = 315 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_budget
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `QUARTER`
                    t_series = VALUE #( ( field = `PLAN`    label = `Plan` )
                                        ( field = `ACTUAL`  label = `Actual`  color = `#C0392B` )
                                        ( field = `OUTLOOK` label = `Outlook` ) )
                    t_color  = VALUE #( ( `#2C3E50` ) ( `#95A5A6` ) ( `#BDC3C7` ) )
                    title    = `Budget per quarter`
                    height   = 300 ) ).
```

![Three bars per quarter: Plan in dark slate from the caller's palette, Actual in the red given to that series, Outlook in the third color of the caller's palette, a light gray](./img/own-palette.svg)

A color is `#` and six hexadecimal digits, in upper or lower case; it is written in upper case into the SVG. Anything else, such as `red` or `#ABC`, raises `zabapdoc_cx_adoc_chart_error`.

## The colors of what is not data

Title, labels, axes and grid have fixed colors; the palette does not change them.

| What | Color |
| --- | --- |
| Background | `#FFFFFF` |
| Title, the total in a donut | `#222222` |
| Labels, legend, axis titles | `#444444` |
| Axis line and the line at zero | `#666666` |
| Grid lines | `#DDDDDD` |

A percentage inside a slice of a pie or a donut is white (`#FFFFFF`) or dark (`#222222`), whichever has the higher contrast on the slice by WCAG 2.

They are the constants `zabapdoc_cl_adoc_chart_color=>ink`; `zabapdoc_cl_adoc_chart_color=>palette( )` returns the default palette.

## No transparency, no gradients

A chart is drawn in solid colors: no transparency, no dashes, no gradients. abap-pdf and print would lose them.

An area is therefore filled in a lighter tint of its series color instead of the color made transparent: `zabapdoc_cl_adoc_chart_color=>tint( )` mixes a color with white, 60 % white by default, so `#004488` becomes `#99B4CF`. Where two areas of a chart that is not stacked overlap, the later one covers the earlier one - see [An area chart](./area-donut-scatter#an-area-chart).
