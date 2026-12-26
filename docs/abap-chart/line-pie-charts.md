# Line and pie charts

A line chart draws a line per series through the categories; a pie chart draws the first series as slices of a circle, one slice per category.

## A line chart

`zabapdoc_cl_adoc_chart=>type-line` draws each series as a line through the middle of the band of each category, with a marker on every point.

<!-- picture: img/line.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_stock,
         week    TYPE string,
         hamburg TYPE i,
         leipzig TYPE i,
         cologne TYPE i,
       END OF ty_s_stock.
DATA lt_stock TYPE STANDARD TABLE OF ty_s_stock WITH EMPTY KEY.

lt_stock = VALUE #( ( week = `W01` hamburg = 420 leipzig = 310 cologne = 150 )
                    ( week = `W02` hamburg = 390 leipzig = 335 cologne = 180 )
                    ( week = `W03` hamburg = 455 leipzig = 300 cologne = 240 )
                    ( week = `W04` hamburg = 470 leipzig = 280 cologne = 260 )
                    ( week = `W05` hamburg = 430 leipzig = 350 cologne = 310 )
                    ( week = `W06` hamburg = 495 leipzig = 365 cologne = 295 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_stock
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-line
                    category = `WEEK`
                    t_series = VALUE #( ( field = `HAMBURG` label = `Warehouse Hamburg` )
                                        ( field = `LEIPZIG` label = `Warehouse Leipzig` )
                                        ( field = `COLOGNE` label = `Warehouse Cologne` ) )
                    title    = `Pallets in stock`
                    x_title  = `Calendar week` ) ).
```

![Three lines over six calendar weeks, in blue with circles, yellow with squares and red with triangles; the legend shows a short line with the marker for each warehouse](./img/line.svg)

- **Markers differ by series**: circle, square, triangle, diamond, and again from the fifth series on. They keep the series apart in grayscale print, where the colors may not. Each marker is filled in the color of its series and has a white outline.
- **Lines are 2 pixels wide.** All lines are drawn first, then all markers, so no line covers a marker.
- **The value axis includes zero**, as for bars.
- **The legend** shows a short line with the marker of each series. It is there when there is more than one series.
- **A single category** gives markers only - a line needs two points.

An area chart is a line chart with the room below each line filled - see [Area, donut and scatter charts](./area-donut-scatter#an-area-chart).

## A pie chart

`zabapdoc_cl_adoc_chart=>type-pie` takes the first series of `t_series` and draws a slice per category, clockwise from the top. Further series are not drawn.

<!-- picture: img/pie.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_channel,
         channel TYPE string,
         orders  TYPE i,
       END OF ty_s_channel.
DATA lt_channel TYPE STANDARD TABLE OF ty_s_channel WITH EMPTY KEY.

lt_channel = VALUE #( ( channel = `Web shop`     orders = 4210 )
                      ( channel = `Field sales`  orders = 2380 )
                      ( channel = `Phone`        orders = 1150 )
                      ( channel = `EDI`          orders = 960 )
                      ( channel = `Trade fairs`  orders = 75 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_channel
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-pie
                    category = `CHANNEL`
                    t_series = VALUE #( ( field = `ORDERS` ) )
                    title    = `Orders per channel` ) ).
```

![A pie of five slices with percentages in the larger ones; the legend below names each channel with its share, Trade fairs with 1 %](./img/pie.svg)

- **One color per category.** A pie has one series, so the slices take the colors of the palette by the place of their category; the `color` of the series is not used. A white line parts a slice from the next.
- **The percentage** stands inside a slice where it fits, in white or dark text, whichever contrasts more with the slice. A slice too narrow for it shows none; its share is still in the legend.
- **The legend** names every slice as `Category (42 %)` and is there unless `no_legend` is set - also for a single series. A share below a half percent reads `<1 %`, one that rounds to 100 % beside another slice `>99 %`; the percentages have no decimals, whatever `format` says.
- **Zero values** are left out of slices and legend; when all values are zero, the chart says `No data`.
- **A negative value** raises `zabapdoc_cx_adoc_chart_error` with the category it stands in - a pie cannot show it.
- **The radius** is half the shorter side of the room left by title and legend, less 4 pixels; a slice of 100 % is a whole circle.

`x_title` and `y_title` mean nothing to a pie - it has no axes.

A donut is a pie with a hole and the total in it - see [Area, donut and scatter charts](./area-donut-scatter#a-donut-chart).
