# Titles, axes, legend and number formats

The configuration gives a chart its title, the titles of its axes, its size, its legend and the way its numbers are written - this page shows each of them.

## The example

<!-- picture: img/titles-axes.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_revenue,
         year    TYPE string,
         acme    TYPE p LENGTH 15 DECIMALS 2,
         example TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_revenue.
DATA lt_revenue TYPE STANDARD TABLE OF ty_s_revenue WITH EMPTY KEY.

lt_revenue = VALUE #( ( year = `2024` acme = `18250.00` example = `12400.00` )
                      ( year = `2025` acme = `21730.50` example = `15980.00` )
                      ( year = `2026` acme = `24410.75` example = `19020.25` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_revenue
  config = VALUE #( type        = zabapdoc_cl_adoc_chart=>type-bar
                    category    = `YEAR`
                    t_series    = VALUE #( ( field = `ACME`    label = `ACME GmbH` )
                                           ( field = `EXAMPLE` label = `Example AG` ) )
                    title       = `Revenue per year`
                    description = `Revenue of ACME GmbH and Example AG from 2024 to 2026, both growing every year.`
                    x_title     = `Fiscal year`
                    y_title     = `Revenue`
                    width       = 560
                    height      = 320
                    format      = VALUE #( group = `.` decimal = `,` suffix = ` EUR` ) ) ).
```

![A bar chart of 560 by 320 pixels: the title on top, "Revenue" above the value axis, whose ticks read "0 EUR", "10.000 EUR", "20.000 EUR" and "30.000 EUR", "Fiscal year" below the years, and the legend at the bottom](./img/titles-axes.svg)

## Titles

| Component | Where it stands |
| --- | --- |
| `title` | Centered on top, bold, 16 pixels; shortened with `...` to the width. It is also the `<title>` of the SVG |
| `y_title` | The title of the value axis: bold, 12 pixels, above the axis at the left edge - for horizontal bars centered below the value axis at the bottom |
| `x_title` | The title of the category axis: centered below the category labels - for horizontal bars above the labels on the left |
| `description` | Not drawn: the `<desc>` of the SVG, for screen readers |

In a scatter chart, both axes are value axes: `x_title` stands below the one at the bottom, `y_title` above the one on the left.

Every title stands horizontally; none is turned, so the title of the value axis is not written along it. A title that is too long for the width is shortened with `...`.

Without `description`, the SVG gets one written from the data: the type, the number of categories with the first and the last, the series by label and the smallest and largest value in your number format - for example `Bar chart: 4 categories from Q1 to Q4, 1 series (ACME GmbH), values from 1200.5 to 1625.` A scatter chart counts its points instead: `Scatter chart: 7 points per series, ...`

## Size

`width` and `height` are the size of the picture in pixels, 640 x 400 when they are 0. Title, legend, axis labels and axis titles take their room, with a margin of 12 pixels all round; the plot is what is left. In a very small picture labels may crowd, but nothing is placed outside it.

## The axes

- **The value axis** gets round ticks: 1, 2 or 5 times a power of ten (0, 10.000, 20.000, 30.000 in the example above). It takes only steps its number format can write, and fewer ticks until its labels fit, has a light grid line at every tick, and a darker line at zero. For bars, lines and areas it always includes zero; the two value axes of a scatter chart do not (see [A scatter chart](./area-donut-scatter#a-scatter-chart)).
- **The category axis** has a label per category. Along the bottom, a label is written on one line; when that does not fit, every label is wrapped at blanks into two lines; then shortened with `...`; and when even that leaves too little room, only every n-th label is shown. On the left (horizontal bars) a label takes at most a third of the chart's width, on one or two lines.

Labels never overlap and are never turned.

## The legend

The legend stands below the plot: a swatch in the color of each series and its label, side by side, wrapped into rows by the width, each row centered. A label too long for a row of its own is shortened with `...`. The legend takes at most half of the room below the title: entries beyond that are counted at the end of its last row, `+12`.

| Chart | Legend |
| --- | --- |
| Bars, lines, areas, scatter | With more than one series, unless `no_legend = abap_true` |
| Pie, donut | Always, an entry per slice with its share, unless `no_legend = abap_true` |

A line or an area chart shows a short line with the marker of the series instead of a square swatch; a scatter chart shows the marker alone.

## Number formats

`format` (type `zabapdoc_cl_adoc_chart=>ty_s_format`) says how the numbers are written - the ticks of the value axes, the total in a donut and the values in the description. The percentages of a pie or a donut do not use it.

| Component | Meaning | Empty |
| --- | --- | --- |
| `decimal` | The decimal separator | A dot |
| `group` | The separator of thousands: `.`, `,`, a blank, an apostrophe | None |
| `prefix` | Before the number, after its sign: `$` gives `-$5` | Nothing |
| `suffix` | After the number: `` ` EUR` ``, `` ` %` `` | Nothing |
| `fixed` | Always write `decimals` decimals | An axis takes the decimals its step needs (0 for 20, 1 for 0.5); the total in a donut and a value in the description at most 2, without trailing zeros; the description takes more where 2 would write the smallest and the largest value alike |
| `decimals` | The decimals when `fixed` is set, 0 to 9 | 0 |

No setting of the user or the system is read: the separators are the ones you give. Numbers are rounded half away from zero.

<!-- picture: img/number-format.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_rate,
         month TYPE string,
         rate  TYPE p LENGTH 5 DECIMALS 2,
       END OF ty_s_rate.
DATA lt_rate TYPE STANDARD TABLE OF ty_s_rate WITH EMPTY KEY.

lt_rate = VALUE #( ( month = `Jan` rate = `2.40` )
                   ( month = `Feb` rate = `2.15` )
                   ( month = `Mar` rate = `1.80` )
                   ( month = `Apr` rate = `1.95` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_rate
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-line
                    category = `MONTH`
                    t_series = VALUE #( ( field = `RATE` label = `Return rate` ) )
                    title    = `Return rate`
                    height   = 260
                    format   = VALUE #( decimal  = `,`
                                        suffix   = ` %`
                                        fixed    = abap_true
                                        decimals = 1 ) ) ).
```

![A line of one series from January to April without a legend; the ticks of the value axis are written with one decimal and a comma, from "0,0 %" to "3,0 %"](./img/number-format.svg)

A number of 10^21 or more cannot be written and raises `zabapdoc_cx_adoc_chart_error`.

## Text widths

Labels are placed by the width of their text, and an SVG carries no font metrics. The chart measures its texts with the widths of Helvetica - the font abap-pdf draws an SVG text in, close to Arial. Every character outside printable ASCII counts as wide as a digit. A browser that shows the chart in another sans-serif font draws texts a little wider or narrower than measured.

If your charts are shown in a font whose metrics you have, implement `zabapdoc_if_adoc_chart_font` (`width( )` and `height( )` of a text) and pass the object as `font` to `svg( )`.
