---
title: abap-chart
---

# Overview

abap-chart turns an internal table into a bar, line, area, pie, donut or scatter chart and returns it as SVG - a string you can put into a PDF, an e-mail, a document or a web page.

The chart is computed in plain ABAP: no chart control of the GUI, no front-end library, no service outside the system. A background job can make one as well as a dialog program.

## The shortest chart

One call of `zabapdoc_cl_adoc_chart=>svg( )` takes the table and a configuration, and returns the SVG.

<!-- picture: img/first-chart.svg from lv_svg -->
```abap
TYPES: BEGIN OF ty_s_revenue,
         quarter TYPE string,
         revenue TYPE p LENGTH 15 DECIMALS 2,
       END OF ty_s_revenue.
DATA lt_revenue TYPE STANDARD TABLE OF ty_s_revenue WITH EMPTY KEY.

lt_revenue = VALUE #( ( quarter = `Q1` revenue = `1200.50` )
                      ( quarter = `Q2` revenue = `1430.00` )
                      ( quarter = `Q3` revenue = `1310.75` )
                      ( quarter = `Q4` revenue = `1625.00` ) ).

DATA(lv_svg) = zabapdoc_cl_adoc_chart=>svg(
  data   = lt_revenue
  config = VALUE #( type     = zabapdoc_cl_adoc_chart=>type-bar
                    category = `QUARTER`
                    t_series = VALUE #( ( field = `REVENUE` label = `ACME GmbH` ) )
                    title    = `Revenue per quarter` ) ).
```

![A bar chart of four quarters with the title "Revenue per quarter" and a value axis from 0 to 1800](./img/first-chart.svg)

The configuration says three things: which chart (`type`), which component of a row is the category (`category`), and which components hold the values (`t_series`, one series per component). Everything else has a default: 640 x 400 pixels, the default palette, a value axis with round ticks, a legend when there is more than one series (a pie and a donut always have one).

## What it draws

| Type | Constant | Page |
| --- | --- | --- |
| Bars, vertical or horizontal, grouped or stacked | `zabapdoc_cl_adoc_chart=>type-bar` | [Bar charts](./bar-charts) |
| A line per series, with a marker on every point | `zabapdoc_cl_adoc_chart=>type-line` | [Line and pie charts](./line-pie-charts) |
| The first series as slices of a circle | `zabapdoc_cl_adoc_chart=>type-pie` | [Line and pie charts](./line-pie-charts) |
| Lines with the room below them filled, side by side or stacked | `zabapdoc_cl_adoc_chart=>type-area` | [Area, donut and scatter charts](./area-donut-scatter) |
| A pie with a hole and the total in it | `zabapdoc_cl_adoc_chart=>type-donut` | [Area, donut and scatter charts](./area-donut-scatter) |
| Points by two numbers: the category along the bottom, the value up the left | `zabapdoc_cl_adoc_chart=>type-scatter` | [Area, donut and scatter charts](./area-donut-scatter) |

The class [`zabapdoc_cl_adoc_chart`](/reference/abap-chart/zabapdoc_cl_adoc_chart) is the only one a caller needs. Its type `ty_s_config` holds the whole configuration; [The data](./data) says how the table is read, [Titles, axes, legend and number formats](./titles-axes) and [Colors](./colors) say what else it holds.

To try the library on a system without data of your own, `zabapdoc_cl_adoc_chart_demo=>chart( )` draws one chart of the type you pass from made-up sample data, and `zabapdoc_cl_adoc_chart_demo=>charts( )` one chart of every type. The configuration of each of them in the [source of the class](https://github.com/abap-documents/abap-chart/blob/0f860d08b478f30dc3fbd88a0d3dfb96c65772cd/src/zabapdoc_cl_adoc_chart_demo.clas.abap) is an example of how such a chart is asked for.

## What the SVG is

- **Small and plain.** Every element stands on a line of its own: `rect`, `line`, `path` and `text`, each with its colors written out. There is no CSS, no `<g>`, no `<defs>`.
- **Readable for screen readers.** The root has `role="img"`, then `<title>` (the title of the chart) and `<desc>`. The description is written from the data when you give none: the type, the categories, the series and the range of the values.
- **No text is turned.** Long category labels are wrapped, shortened with `...` or thinned out instead, and the title of the value axis stands above the axis, not along it.
- **Texts are measured in Helvetica.** The SVG asks for `Helvetica, Arial, sans-serif`; a viewer without Helvetica takes a font close to it.
- **It goes into a PDF as it is.** The SVG uses only what [abap-pdf](/abap-pdf/) reads, so a chart can be drawn on a PDF page as lines and fillings - see [A chart in a PDF](./chart-in-pdf).

## How it is checked

The unit tests of the library compare the SVG of every sample chart with an expected file; a workflow parses every one of them as XML, checks it against the elements and attributes abap-pdf reads, and renders it with one pinned renderer. Texts that leave the picture or overlap each other fail that run. The same workflow then places every sample chart on a PDF page with abap-pdf at a pinned commit, with abap-pdf at the commit this site pins too, and fails when abap-pdf raises or names a part of a chart it leaves out. This runs under the transpiler, not on an SAP system - see [How the libraries are tested](/get-started/testing). The library is installed with abapGit on its own, see [Installation](/get-started/); `main` and the branch `702` are described under [Releases](/get-started/releases).

## Daily performance report

Use the trend class for a fixed 800 × 380 SVG with one column series and one line. The left scale measures volume and the right scale measures rate. Pass at least two valid, strictly increasing dates. The x distance is proportional to the elapsed days. Use short axis titles.

```abap
DATA(lv_report) = zabapdoc_cl_adoc_chart_trend=>svg(
    points = VALUE #( ( day = '20260101' volume = 1000 rate = 3 )
                      ( day = '20260102' volume = 1100 rate = 4 )
                      ( day = '20260105' volume = 850 rate_gap = abap_true )
                      ( day = '20260106' volume_gap = abap_true rate = 0 ) )
    title = `Daily shipments and returns`
    left_title = `Shipments` right_title = `Returns (%)` ).
```

A missing rate interrupts the line. A missing volume suppresses that column. An explicit zero remains a measurement.
