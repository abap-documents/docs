# The data

A chart is drawn from any internal table with a structured row: one component is the category of a row, and every value component you name is a series.

## A table, a category, the series

Each row of the table is one category - a bar group, a point of each line, a slice; in a scatter chart, the position of the points along the bottom. The configuration names the component that holds the category in `category`, and one entry in `t_series` per value component:

<!-- picture: img/data-two-series.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_sales,
         month   TYPE string,
         acme    TYPE p LENGTH 15 DECIMALS 2,
         example TYPE i,
       END OF ty_s_sales.
DATA lt_sales TYPE STANDARD TABLE OF ty_s_sales WITH EMPTY KEY.

lt_sales = VALUE #( ( month = `Jan` acme = `310.40` example = 250 )
                    ( month = `Feb` acme = `285.00` example = 270 )
                    ( month = `Mar` acme = `342.90` example = 310 ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_sales
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `MONTH`
                    t_series = VALUE #( ( field = `ACME`    label = `ACME GmbH` )
                                        ( field = `EXAMPLE` label = `Example AG` ) )
                    title    = `Orders per month` ) ).
```

![Grouped bars for January to March, a blue bar for ACME GmbH and a yellow one for Example AG in each month, with a legend below the plot](./img/data-two-series.svg)

The order of the rows is the order of the categories; the order of `t_series` is the order of the series - in the bar groups, in the legend and in the palette.

## A series

| Component of `ty_s_series` | Holds |
| --- | --- |
| `field` | The name of the value component in the row; upper or lower case does not matter |
| `label` | Its name in the legend; empty: `field` as you wrote it |
| `color` | Its color as `#RRGGBB`; empty: the color of its place in the palette, see [Colors](./colors) |

At least one series is needed. A value may be of any type that converts to a floating-point number: integers, packed numbers, floats, and a character or string component that holds a number such as `12.5` or `-7`. The table may be a standard, sorted or hashed table; the categories follow the order in which `LOOP AT` reads it.

## The category

The category is written as ABAP writes the component into a string template. A string or a character component is shown as it is; a date of type `d` would show as `20270115`, so put the text you want to see into a string component of its own.

Without `category`, the categories are the row numbers: `1`, `2`, `3` and so on.

A scatter chart needs a number as category: it turns the text back into a number, so give a numeric component (or a text that holds a number) - see [A scatter chart](./area-donut-scatter#a-scatter-chart).

## An empty table

A table without rows is no error: the chart has its background, its title and the words `No data` in the middle.

<!-- picture: img/data-empty.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_sales,
         month TYPE string,
         acme  TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_sales.
DATA lt_sales TYPE STANDARD TABLE OF ty_s_sales WITH EMPTY KEY.

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_sales
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `MONTH`
                    t_series = VALUE #( ( field = `ACME` ) )
                    title    = `Orders per month`
                    width    = 400
                    height   = 200 ) ).
```

![A white picture with the title "Orders per month" and the words "No data" in the middle](./img/data-empty.svg)

## Errors

`svg( )` raises `zabapdoc_cx_adoc_chart_error` and returns no SVG when the data cannot be read or cannot be drawn as the type asks. The exception inherits from `cx_no_check`, so it needs no `RAISING` clause; catch it where a chart that cannot be drawn should not end the program.

| Raised when | Text of the exception |
| --- | --- |
| `t_series` is empty | `Chart: no series - name at least one value component in t_series` |
| The rows have no component of the name in `category` | `Chart: the rows have no component ... for the category` |
| The rows have no component of the name in `field` | `Chart: the rows have no component ... for a series` |
| A value does not convert to a number | `Chart: the value of ... in row ... is no number: ...` |
| `type` is empty | `Chart: no type - set type to one of the constants type` |
| `type` is not one of the six types of `zabapdoc_cl_adoc_chart=>type` | `Chart: the type ... is not built` |
| A color in `t_series` or `t_color` is not `#RRGGBB` | `Chart: the colour ... of ... is not #RRGGBB` |
| A pie or a donut has a negative value | `Chart: a pie cannot show the negative value ...` |
| A category of a scatter chart is no number | `Chart: a scatter chart needs a number as category, not ...` |

## What the chart sees of the table

`zabapdoc_cl_adoc_chart=>read( )` returns what the chart classes work with: `t_category`, the categories as text, and `t_series`, each series with its label, its color and its values as floating-point numbers. Call it to check a table before you draw it; its signature is in the [reference](/reference/abap-chart/zabapdoc_cl_adoc_chart).
