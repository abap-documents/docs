# Bar charts

A bar chart is drawn upright or lying, with the series of a category side by side (grouped) or on top of each other (stacked) - two flags of the configuration choose.

| `horizontal` | `stacked` | The chart |
| --- | --- | --- |
| - | - | Vertical bars, grouped: a band per category, a bar per series in it |
| - | `abap_true` | Vertical bars, stacked: one bar per category, the series on top of each other |
| `abap_true` | - | Horizontal bars, grouped: the categories one below the other on the left |
| `abap_true` | `abap_true` | Horizontal bars, stacked |

The type is `zabapdoc_cl_adoc_chart=>type-bar` for all four.

## Grouped bars

Without a flag, each category gets a band and each series a bar in it, in the order of `t_series`. Bars grow up from zero for a positive value and down for a negative one, and the value axis always includes zero.

<!-- picture: img/bars-grouped.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_result,
         quarter TYPE string,
         north   TYPE p LENGTH 15 DECIMALS 2,
         south   TYPE p LENGTH 15 DECIMALS 2,
         west    TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_result.
DATA lt_result TYPE STANDARD TABLE OF ty_s_result WITH EMPTY KEY.

lt_result = VALUE #( ( quarter = `Q1` north = `42.0` south = `-12.5` west = `18.0` )
                     ( quarter = `Q2` north = `55.5` south = `8.0`   west = `21.5` )
                     ( quarter = `Q3` north = `38.0` south = `15.5`  west = `-6.0` )
                     ( quarter = `Q4` north = `61.0` south = `24.0`  west = `30.5` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_result
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `QUARTER`
                    t_series = VALUE #( ( field = `NORTH` label = `North` )
                                        ( field = `SOUTH` label = `South` )
                                        ( field = `WEST`  label = `West` ) )
                    title    = `Result per region`
                    y_title  = `EUR thousand` ) ).
```

![Three bars per quarter in blue, yellow and red; the bar of South in Q1 and that of West in Q3 reach below the zero line](./img/bars-grouped.svg)

A bar of zero is not drawn. Bars of a group stand a pixel apart when they are wider than 4 pixels.

## Stacked bars

With `stacked = abap_true`, a category has one bar, and the series are put on top of each other in their order. Positive values stack up from zero, negative values down from zero, so a bar shows the sum of the positive and the sum of the negative parts.

<!-- picture: img/bars-stacked.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_cost,
         month     TYPE string,
         material  TYPE p LENGTH 15 DECIMALS 2,
         personnel TYPE p LENGTH 15 DECIMALS 2,
         freight   TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_cost.
DATA lt_cost TYPE STANDARD TABLE OF ty_s_cost WITH EMPTY KEY.

lt_cost = VALUE #( ( month = `Jan` material = `120.0` personnel = `80.0` freight = `15.0` )
                   ( month = `Feb` material = `135.0` personnel = `82.5` freight = `18.0` )
                   ( month = `Mar` material = `110.0` personnel = `85.0` freight = `12.5` )
                   ( month = `Apr` material = `150.0` personnel = `86.0` freight = `21.0` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_cost
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `MONTH`
                    t_series = VALUE #( ( field = `MATERIAL`  label = `Material` )
                                        ( field = `PERSONNEL` label = `Personnel` )
                                        ( field = `FREIGHT`   label = `Freight` ) )
                    stacked  = abap_true
                    title    = `Cost per month`
                    y_title  = `EUR thousand` ) ).
```

![One bar per month from January to April, each made of a blue part for material, a yellow part for personnel and a red part for freight on top](./img/bars-stacked.svg)

## Horizontal bars

With `horizontal = abap_true`, the categories stand one below the other on the left, the first on top, and the bars grow to the right (and to the left for a negative value). The value axis runs along the bottom. Use it when the category labels are long.

<!-- picture: img/bars-horizontal.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_product,
         product TYPE string,
         units   TYPE i,
       END OF ty_s_product.
DATA lt_product TYPE STANDARD TABLE OF ty_s_product WITH EMPTY KEY.

lt_product = VALUE #( ( product = `Pallet truck, manual, 2500 kg` units = 412 )
                      ( product = `Shelf unit, galvanized steel` units = 655 )
                      ( product = `Safety gloves` units = 1280 )
                      ( product = `Stretch film for pallets, 500 mm wide, 23 micrometers` units = 940 )
                      ( product = `Cable ties` units = 305 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_product
  config = VALUE #( type       = zabapdoc_cl_adoc_chart=>type-bar
                    category   = `PRODUCT`
                    t_series   = VALUE #( ( field = `UNITS` label = `Units sold` ) )
                    horizontal = abap_true
                    title      = `Units sold per product`
                    y_title    = `Units` ) ).
```

![Five horizontal bars with the product names on the left; the longest name, of the stretch film, is wrapped into two lines](./img/bars-horizontal.svg)

The labels on the left take at most a third of the width of the chart. A label that does not fit is wrapped at blanks into two lines where its band is high enough for them, and shortened with `...` where it is still too long. When the bands are lower than a line of text, only every n-th label is shown.

`stacked = abap_true` stacks horizontal bars the same way, to the right for positive and to the left for negative values.

<!-- picture: img/bars-horizontal-stacked.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_hours,
         team     TYPE string,
         planned  TYPE i,
         overtime TYPE i,
       END OF ty_s_hours.
DATA lt_hours TYPE STANDARD TABLE OF ty_s_hours WITH EMPTY KEY.

lt_hours = VALUE #( ( team = `Warehouse` planned = 640 overtime = 85 )
                    ( team = `Shipping`  planned = 480 overtime = 120 )
                    ( team = `Service`   planned = 320 overtime = 30 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_hours
  config = VALUE #( type       = zabapdoc_cl_adoc_chart=>type-bar
                    category   = `TEAM`
                    t_series   = VALUE #( ( field = `PLANNED`  label = `Planned` )
                                          ( field = `OVERTIME` label = `Overtime` ) )
                    horizontal = abap_true
                    stacked    = abap_true
                    title      = `Hours per team`
                    height     = 260 ) ).
```

![Three horizontal bars for Warehouse, Shipping and Service, each a blue part for planned hours followed by a yellow part for overtime](./img/bars-horizontal-stacked.svg)

## Axis titles of horizontal bars

`x_title` is the title of the category axis and `y_title` that of the value axis - whichever way the bars lie. In a horizontal chart, `x_title` stands above the labels on the left and `y_title` below the value axis at the bottom. See [Titles, axes, legend and number formats](./titles-axes).
