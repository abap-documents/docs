# What is not supported

This page lists what abap-chart does not do at the commit this site documents, so you know before you build on it.

## Chart types

Bar, line and pie charts are built. The type constants `zabaputil_cl_util_chart=>type-area`, `type-donut` and `type-scatter` exist, but `svg( )` raises `zabaputil_cx_util_chart_error` with `Chart: the type ... is not built` for them.

Not built either:

- **Bars and lines in one chart**, and a second value axis.
- **A time axis**: a date is a category like any other text, one per row, at equal distances.
- **Values on the marks**, reference lines (a target, an average) and notes.

## Data

- **No missing values.** ABAP has no null: an initial value is a zero - a bar is not drawn, a line goes through zero.
- **A pie draws only the first series**, and no negative value.
- **The category is text**, written as a string template writes the component.

## Look

- **No text is turned.** Long category labels are wrapped, shortened or thinned out; the title of the value axis stands above it.
- **No transparency, dashes or gradients**, no rounded bars, no shadows.
- **Fixed sizes of text**: the title is 16 pixels, everything else 12; the colors of title, labels, axes and grid are fixed (see [Colors](./colors)).
- **The legend stands below the plot**; it can be switched off, not moved.
- **Text widths are those of Helvetica.** Characters outside printable ASCII - other scripts among them - count as wide as a digit unless you pass metrics of your own (see [Text widths](./titles-axes#text-widths)).

## Output

- **SVG only.** There is no PNG or JPEG output; a browser or a PDF draws the SVG.
- **No interaction or animation**: no tooltips, zoom or clicks.
- **No 3D charts.**
- **The PDF itself** is the work of abap-pdf - see [A chart in a PDF](./chart-in-pdf).
- **No setting of the user is read**: decimal and group separators are the ones you give in `format`.
