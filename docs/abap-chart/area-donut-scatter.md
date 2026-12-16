# Area, donut and scatter charts

An area chart fills the room below each line, a donut is a pie with a hole and the total in it, and a scatter chart places points by two numbers - this page shows each of them.

## An area chart

`zabaputil_cl_util_chart=>type-area` draws a line chart and fills the room between each line and zero in a lighter tint of the series color. With `stacked = abap_true`, the series stand on top of each other, so the top line shows the sum.

<!-- picture: img/area-stacked.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_orders,
         month TYPE string,
         north TYPE i,
         south TYPE i,
         east  TYPE i,
       END OF ty_s_orders.
DATA lt_orders TYPE STANDARD TABLE OF ty_s_orders WITH EMPTY KEY.

lt_orders = VALUE #( ( month = `Jan` north = 120 south = 80  east = 45 )
                     ( month = `Feb` north = 135 south = 95  east = 50 )
                     ( month = `Mar` north = 160 south = 90  east = 70 )
                     ( month = `Apr` north = 150 south = 110 east = 85 )
                     ( month = `May` north = 175 south = 120 east = 80 )
                     ( month = `Jun` north = 190 south = 115 east = 95 ) ).

DATA(lv_svg) = zabaputil_cl_util_chart=>svg(
  data   = lt_orders
  config = VALUE #( type     = zabaputil_cl_util_chart=>type-area
                    category = `MONTH`
                    t_series = VALUE #( ( field = `NORTH` label = `North` )
                                        ( field = `SOUTH` label = `South` )
                                        ( field = `EAST`  label = `East` ) )
                    stacked  = abap_true
                    title    = `Orders per month, three regions`
                    y_title  = `Orders` ) ).
```

![Three stacked areas over six months, light blue for North at the bottom, light yellow for South above it and light red for East on top, each with its line and markers in the full color of its series](./img/area-stacked.svg)

- **The fill is a tint, not a transparency**: the color of the series mixed with 60 % white (`zabaputil_cl_util_chart_color=>tint( )`), so `#004488` fills as `#99B4CF`. The line and the markers keep the full color.
- **Stacked** works as for [stacked bars](./bar-charts#stacked-bars): positive values stack up from zero, negative values down from zero. Each series fills the room between its line and the one it stands on.
- **Without `stacked`**, every series fills down to zero, in the order of `t_series`: a later area covers an earlier one where they overlap. The lines and markers are drawn after all areas, so none of them is covered.
- **Everything else is a line chart**: the markers by series, the value axis that includes zero, the legend with a short line and the marker - see [Line and pie charts](./line-pie-charts#a-line-chart). A single category gives no area, only its markers.

## A donut chart

`zabaputil_cl_util_chart=>type-donut` draws the first series as a pie with a hole, and writes the total of the series in the hole with the label of the series below it.

<!-- picture: img/donut.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_cost,
         kind  TYPE string,
         value TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_cost.
DATA lt_cost TYPE STANDARD TABLE OF ty_s_cost WITH EMPTY KEY.

lt_cost = VALUE #( ( kind = `Personnel` value = `4200.00` )
                   ( kind = `Material`  value = `3100.00` )
                   ( kind = `Energy`    value = `1250.00` )
                   ( kind = `Rent`      value = `980.00` )
                   ( kind = `Other`     value = `670.00` ) ).

DATA(lv_svg) = zabaputil_cl_util_chart=>svg(
  data   = lt_cost
  config = VALUE #( type     = zabaputil_cl_util_chart=>type-donut
                    category = `KIND`
                    t_series = VALUE #( ( field = `VALUE` label = `EUR thousand` ) )
                    title    = `Costs of ACME GmbH by kind`
                    format   = VALUE #( group = `.` decimal = `,` ) ) ).
```

![A ring of five segments with percentages in the wider ones; in the hole the total "10.200" in bold and "EUR thousand" below it; the legend names each kind with its share](./img/donut.svg)

- **`hole`** is the radius of the hole in percent of the radius of the ring, 1 to 95; 0 (or a negative number) gives 55. A larger number gives a thinner ring.
- **The total** is the sum of the series, written in `format`, bold in 16 pixels. Below it stands the label of the series - which is the name of the component when the series has no `label`. Both are left out when the total is wider than the hole leaves room for, or the hole is too small for two lines of text.
- **The percentages** stand in the middle of the ring where they fit, as in a pie.
- **Everything else is a pie**: the colors by category, the legend with the share of each slice, zero values left out, a negative value raises `zabaputil_cx_util_chart_error` - see [Line and pie charts](./line-pie-charts#a-pie-chart).

## A scatter chart

`zabaputil_cl_util_chart=>type-scatter` places a point per row and series: the category component is the number along the bottom (x), the value of a series the number up the left (y).

<!-- picture: img/scatter.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_sale,
         price  TYPE p LENGTH 15 DECIMALS 2,
         pumps  TYPE i,
         valves TYPE i,
       END OF ty_s_sale.
DATA lt_sale TYPE STANDARD TABLE OF ty_s_sale WITH EMPTY KEY.

lt_sale = VALUE #( ( price = `9.90`  pumps = 520 valves = 410 )
                   ( price = `12.50` pumps = 455 valves = 380 )
                   ( price = `14.90` pumps = 390 valves = 365 )
                   ( price = `17.50` pumps = 330 valves = 300 )
                   ( price = `19.90` pumps = 260 valves = 285 )
                   ( price = `24.90` pumps = 180 valves = 230 )
                   ( price = `29.90` pumps = 120 valves = 190 ) ).

DATA(lv_svg) = zabaputil_cl_util_chart=>svg(
  data   = lt_sale
  config = VALUE #( type     = zabaputil_cl_util_chart=>type-scatter
                    category = `PRICE`
                    t_series = VALUE #( ( field = `PUMPS`  label = `Pumps` )
                                        ( field = `VALVES` label = `Valves` ) )
                    title    = `Units sold by price`
                    x_title  = `Price in EUR`
                    y_title  = `Units` ) ).
```

![Fourteen points: blue circles for pumps and yellow squares for valves, falling from the top left to the bottom right; both axes start near the smallest value instead of at zero](./img/scatter.svg)

- **The category must be a number.** It is read as text like any category (see [The data](./data#the-category)) and turned back into a number; a category that is no number raises `zabaputil_cx_util_chart_error` with `Chart: a scatter chart needs a number as category, not ...`. Without `category`, x is the row number.
- **Two value axes**, both with round ticks and both written in `format`. Neither is forced to include zero: each runs from its smallest to its largest value, with 2 % of the span added at both ends so that no marker sits on the edge of the plot, and the ticks are rounded outward from there.
- **The darker line** of each axis stands at zero, or at the end of the axis nearest to zero when zero lies outside it - in the example, along the left and the bottom edge of the plot.
- **`x_title`** stands below the axis at the bottom, **`y_title`** above the axis on the left.
- **Markers differ by series** as in a line chart: circle, square, triangle, diamond. No line joins them.
- **The legend** shows the marker of each series, without a line, when there is more than one series.
- **The description** written from the data counts the points per series instead of naming a first and a last category, for example `Scatter chart: 7 points per series, 2 series (Pumps, Valves), values from 120 to 520.`

`horizontal` and `stacked` mean nothing to a donut or a scatter chart; `hole` means something only to a donut.
